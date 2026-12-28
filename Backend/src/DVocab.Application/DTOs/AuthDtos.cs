namespace DVocab.Application.DTOs;

public record RegisterRequest(
    string Username,
    string Email,
    string Password,
    string DisplayName,
    string ActiveLanguageCode = "en");

public record LoginRequest(string EmailOrUsername, string Password);

public record AuthResponse(string Token, UserProfileDto User);

public record UserProfileDto(
    Guid Id,
    string Username,
    string Email,
    string DisplayName,
    string AvatarColor,
    string ActiveLanguageCode,
    int TotalXp,
    int Level,
    int CurrentStreak,
    int LongestStreak,
    int StreakFreezes,
    int Gems,
    int DailyGoalXp,
    int TodayXp,
    bool StudiedToday);

public record UpdateProfileRequest(
    string? DisplayName,
    string? ActiveLanguageCode,
    int? DailyGoalXp,
    string? AvatarColor);
