using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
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

    public AuthService(DVocabDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
    {
        var username = request.Username.Trim().ToLowerInvariant();
        var email = request.Email.Trim().ToLowerInvariant();

        if (await _db.Users.AnyAsync(u => u.Username == username || u.Email == email))
            throw new InvalidOperationException("Tên đăng nhập hoặc email đã tồn tại.");

        var palette = new[] { "#6366f1", "#ec4899", "#14b8a6", "#f59e0b", "#8b5cf6", "#0ea5e9" };
        var user = new User
        {
            Username = username,
            Email = email,
            DisplayName = string.IsNullOrWhiteSpace(request.DisplayName) ? request.Username : request.DisplayName.Trim(),
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
            ActiveLanguageCode = string.IsNullOrWhiteSpace(request.ActiveLanguageCode) ? "en" : request.ActiveLanguageCode,
            AvatarColor = palette[Random.Shared.Next(palette.Length)],
            StreakFreezes = 2,
            Gems = 150,
            DailyGoalXp = 50
        };

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        var profile = await BuildProfileAsync(user);
        return new AuthResponse(GenerateJwt(user), profile);
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request)
    {
        var key = request.EmailOrUsername.Trim().ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == key || u.Username == key);
        if (user is null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            throw new UnauthorizedAccessException("Sai thông tin đăng nhập hoặc mật khẩu.");

        var profile = await BuildProfileAsync(user);
        return new AuthResponse(GenerateJwt(user), profile);
    }

    public async Task<UserProfileDto> GetProfileAsync(Guid userId)
    {
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Id == userId)
            ?? throw new KeyNotFoundException("Không tìm thấy người dùng.");
        return await BuildProfileAsync(user);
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
        return await BuildProfileAsync(user);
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

    private async Task<UserProfileDto> BuildProfileAsync(User user)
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
            new Claim("displayName", user.DisplayName)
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
