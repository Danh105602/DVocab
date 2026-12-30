using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using System.Text.RegularExpressions;
using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using DVocab.Domain.Entities;
using DVocab.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace DVocab.Infrastructure.Services;

public class AuthService : IAuthService
{
    private readonly DVocabDbContext _db;
    private readonly IConfiguration _config;
    private static readonly string[] Palette = { "#3b66f5", "#ec4899", "#14b8a6", "#f59e0b", "#8b5cf6", "#0ea5e9" };

    public AuthService(DVocabDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
    {
        var username = request.Username.Trim().ToLowerInvariant();
        var email = request.Email.Trim().ToLowerInvariant();

        if (username.Length < 3 || !Regex.IsMatch(username, "^[a-z0-9._-]+$"))
            throw new InvalidOperationException("Tên đăng nhập phải từ 3 ký tự trở lên (chỉ gồm chữ cái, số, dấu chấm hoặc gạch dưới).");

        if (!email.Contains('@') || !email.Contains('.'))
            throw new InvalidOperationException("Địa chỉ email không hợp lệ.");

        var hasLetter = Regex.IsMatch(request.Password ?? string.Empty, "[A-Za-z]");
        var hasDigit = Regex.IsMatch(request.Password ?? string.Empty, "[0-9]");
        if (string.IsNullOrWhiteSpace(request.Password) || request.Password.Length < 6 || !hasLetter || !hasDigit)
            throw new InvalidOperationException("Mật khẩu phải từ 6 ký tự trở lên và bắt buộc chứa cả chữ cái lẫn chữ số (VD: dvocab123).");

        if (await _db.Users.AnyAsync(u => u.Username == username))
            throw new InvalidOperationException("Tên đăng nhập này đã được sử dụng.");

        if (await _db.Users.AnyAsync(u => u.Email == email))
            throw new InvalidOperationException("Email này đã được đăng ký. Hãy đăng nhập hoặc dùng đăng nhập xã hội.");

        var user = new User
        {
            Username = username,
            Email = email,
            DisplayName = string.IsNullOrWhiteSpace(request.DisplayName) ? request.Username.Trim() : request.DisplayName.Trim(),
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            AuthProvider = "local",
            ActiveLanguageCode = string.IsNullOrWhiteSpace(request.ActiveLanguageCode) ? "en" : request.ActiveLanguageCode.Trim().ToLowerInvariant(),
            AvatarColor = Palette[Random.Shared.Next(Palette.Length)],
            StreakFreezes = 2,
            Gems = 150,
            DailyGoalXp = 50
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        var profile = await BuildProfileAsync(user, isGuestDemo: false);
        return new AuthResponse(GenerateJwt(user), profile);
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request)
    {
        var key = request.EmailOrUsername.Trim().ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == key || u.Username == key);
        if (user is null)
            throw new UnauthorizedAccessException("Tài khoản không tồn tại.");

        if (string.IsNullOrWhiteSpace(user.PasswordHash) && user.AuthProvider != "local")
            throw new UnauthorizedAccessException($"Tài khoản này được đăng ký bằng {user.AuthProvider.ToUpperInvariant()}. Vui lòng đăng nhập bằng nút {user.AuthProvider}.");

        if (!BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            throw new UnauthorizedAccessException("Mật khẩu không chính xác.");

        var profile = await BuildProfileAsync(user, isGuestDemo: false);
        return new AuthResponse(GenerateJwt(user), profile);
    }

    public async Task<AuthResponse> QuickLoginAsync(QuickLoginRequest request)
    {
        var allowedPresets = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "demo", "linh_polyglot", "nam_hsk", "duc_berlin"
        };

        if (!string.IsNullOrWhiteSpace(request.PresetUsername))
        {
            var preset = request.PresetUsername.Trim().ToLowerInvariant();
            if (!allowedPresets.Contains(preset))
                throw new InvalidOperationException("Tài khoản trải nghiệm không hợp lệ.");

            var existing = await _db.Users.FirstOrDefaultAsync(u => u.Username == preset);
            if (existing is null)
            {
                var demoId = await GetOrCreateDemoUserIdAsync();
                existing = await _db.Users.FirstAsync(u => u.Id == demoId);
            }

            var presetProfile = await BuildProfileAsync(existing, isGuestDemo: false);
            return new AuthResponse(GenerateJwt(existing), presetProfile);
        }

        // 1-click instant learner account creation (no password friction)
        var rawDisplay = string.IsNullOrWhiteSpace(request.DisplayName)
            ? "Học viên DVocab"
            : request.DisplayName.Trim();
        if (rawDisplay.Length > 40) rawDisplay = rawDisplay[..40];

        var lang = string.IsNullOrWhiteSpace(request.ActiveLanguageCode)
            ? "en"
            : request.ActiveLanguageCode.Trim().ToLowerInvariant();
        if (lang is not ("en" or "ko" or "zh" or "de")) lang = "en";

        var slug = Regex.Replace(rawDisplay.ToLowerInvariant(), "[^a-z0-9]", "");
        if (slug.Length < 3) slug = "learner";
        if (slug.Length > 14) slug = slug[..14];

        var username = $"{slug}_{Random.Shared.Next(1000, 9999)}";
        while (await _db.Users.AnyAsync(u => u.Username == username))
        {
            username = $"{slug}_{Random.Shared.Next(10000, 99999)}";
        }

        var quickUser = new User
        {
            Username = username,
            Email = $"{username}@quick.dvocab.app",
            DisplayName = rawDisplay,
            PasswordHash = string.Empty,
            AuthProvider = "quick",
            ActiveLanguageCode = lang,
            AvatarColor = Palette[Random.Shared.Next(Palette.Length)],
            StreakFreezes = 2,
            Gems = 150,
            DailyGoalXp = 50
        };

        _db.Users.Add(quickUser);
        await _db.SaveChangesAsync();

        var profile = await BuildProfileAsync(quickUser, isGuestDemo: false);
        return new AuthResponse(GenerateJwt(quickUser), profile);
    }

    public async Task<AuthResponse> LoginOrRegisterExternalAsync(ExternalAuthUserInfo info)
    {
        var provider = info.Provider.Trim().ToLowerInvariant();
        var email = info.Email.Trim().ToLowerInvariant();

        var user = await _db.Users.FirstOrDefaultAsync(u =>
            u.AuthProvider == provider && u.ProviderUserId == info.ProviderUserId);

        if (user is null && !string.IsNullOrWhiteSpace(email))
        {
            user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);
            if (user is not null)
            {
                // Link existing account safely and refresh avatar
                if (string.IsNullOrWhiteSpace(user.AvatarUrl) && !string.IsNullOrWhiteSpace(info.AvatarUrl))
                    user.AvatarUrl = info.AvatarUrl;
                user.EmailVerified = true;
                await _db.SaveChangesAsync();
            }
        }

        if (user is null)
        {
            var baseUsername = Regex.Replace(
                (!string.IsNullOrWhiteSpace(email) ? email.Split('@')[0] : info.DisplayName).ToLowerInvariant(),
                "[^a-z0-9._-]",
                "");
            if (baseUsername.Length < 3) baseUsername = $"{provider}_user";

            var username = baseUsername;
            var suffix = 1;
            while (await _db.Users.AnyAsync(u => u.Username == username))
            {
                username = $"{baseUsername}{suffix++}";
            }

            user = new User
            {
                Username = username,
                Email = string.IsNullOrWhiteSpace(email) ? $"{username}@{provider}.dvocab.local" : email,
                DisplayName = string.IsNullOrWhiteSpace(info.DisplayName) ? username : info.DisplayName.Trim(),
                PasswordHash = string.Empty,
                AuthProvider = provider,
                ProviderUserId = info.ProviderUserId,
                AvatarUrl = info.AvatarUrl,
                EmailVerified = true,
                AvatarColor = Palette[Random.Shared.Next(Palette.Length)],
                ActiveLanguageCode = "en",
                StreakFreezes = 2,
                Gems = 150,
                DailyGoalXp = 50
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();
        }
        else if (!string.IsNullOrWhiteSpace(info.AvatarUrl) && user.AvatarUrl != info.AvatarUrl)
        {
            user.AvatarUrl = info.AvatarUrl;
            await _db.SaveChangesAsync();
        }

        var profile = await BuildProfileAsync(user, isGuestDemo: false);
        return new AuthResponse(GenerateJwt(user), profile);
    }

    public async Task ChangePasswordAsync(Guid userId, ChangePasswordRequest request)
    {
        var hasLetter = Regex.IsMatch(request.NewPassword ?? string.Empty, "[A-Za-z]");
        var hasDigit = Regex.IsMatch(request.NewPassword ?? string.Empty, "[0-9]");
        if (string.IsNullOrWhiteSpace(request.NewPassword) || request.NewPassword.Length < 6 || !hasLetter || !hasDigit)
            throw new InvalidOperationException("Mật khẩu mới phải từ 6 ký tự trở lên và bắt buộc chứa cả chữ cái lẫn chữ số (VD: dvocab123).");

        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId)
            ?? throw new KeyNotFoundException("Không tìm thấy người dùng.");

        if (!string.IsNullOrWhiteSpace(user.PasswordHash))
        {
            if (string.IsNullOrWhiteSpace(request.CurrentPassword) ||
                !BCrypt.Net.BCrypt.Verify(request.CurrentPassword, user.PasswordHash))
            {
                throw new UnauthorizedAccessException("Mật khẩu hiện tại không đúng.");
            }
        }

        user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
        await _db.SaveChangesAsync();
    }

    public async Task<UserProfileDto> GetProfileAsync(Guid userId, bool isGuestDemo = false)
    {
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId)
            ?? throw new KeyNotFoundException("Không tìm thấy người dùng.");
        return await BuildProfileAsync(user, isGuestDemo);
    }

    public async Task<UserProfileDto> UpdateProfileAsync(Guid userId, UpdateProfileRequest request)
    {
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId)
            ?? throw new KeyNotFoundException("Không tìm thấy người dùng.");

        if (!string.IsNullOrWhiteSpace(request.DisplayName))
            user.DisplayName = request.DisplayName.Trim();
        if (!string.IsNullOrWhiteSpace(request.ActiveLanguageCode))
            user.ActiveLanguageCode = request.ActiveLanguageCode.Trim().ToLowerInvariant();
        if (request.DailyGoalXp is > 0 and <= 500)
            user.DailyGoalXp = request.DailyGoalXp.Value;
        if (!string.IsNullOrWhiteSpace(request.AvatarColor))
            user.AvatarColor = request.AvatarColor.Trim();

        await _db.SaveChangesAsync();
        return await BuildProfileAsync(user, isGuestDemo: false);
    }

    public async Task<Guid> GetOrCreateDemoUserIdAsync()
    {
        var demo = await _db.Users.FirstOrDefaultAsync(u => u.Username == "demo");
        if (demo is not null) return demo.Id;

        var first = await _db.Users.FirstOrDefaultAsync();
        if (first is not null) return first.Id;

        var created = new User
        {
            Username = "demo",
            Email = "demo@dvocab.app",
            DisplayName = "Học viên DVocab",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Demo@123"),
            AuthProvider = "local",
            ActiveLanguageCode = "en",
            TotalXp = 620,
            Level = 3,
            CurrentStreak = 6,
            LongestStreak = 12,
            StreakFreezes = 2,
            Gems = 280,
            DailyGoalXp = 50
        };
        _db.Users.Add(created);
        await _db.SaveChangesAsync();
        return created.Id;
    }

    private async Task<UserProfileDto> BuildProfileAsync(User user, bool isGuestDemo)
    {
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var todayLog = await _db.DailyActivityLogs
            .FirstOrDefaultAsync(x => x.UserId == user.Id && x.ActivityDate == today);
        var todayXp = todayLog?.XpEarned ?? 0;

        return new UserProfileDto(
            user.Id,
            user.Username,
            user.Email,
            user.DisplayName,
            user.AvatarColor,
            user.AvatarUrl,
            user.AuthProvider,
            isGuestDemo,
            user.ActiveLanguageCode,
            user.TotalXp,
            user.Level,
            user.CurrentStreak,
            user.LongestStreak,
            user.StreakFreezes,
            user.Gems,
            user.DailyGoalXp,
            todayXp,
            todayXp > 0);
    }

    private string GenerateJwt(User user)
    {
        var secret = _config["Jwt:Key"] ?? "DVocab_Super_Secret_Development_Key_2026_Change_In_Prod!";
        var issuer = _config["Jwt:Issuer"] ?? "DVocab.Api";
        var audience = _config["Jwt:Audience"] ?? "DVocab.Frontend";

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Username),
            new Claim("displayName", user.DisplayName),
            new Claim("provider", user.AuthProvider)
        };

        var token = new JwtSecurityToken(
            issuer: issuer,
            audience: audience,
            claims: claims,
            expires: DateTime.UtcNow.AddDays(14),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
