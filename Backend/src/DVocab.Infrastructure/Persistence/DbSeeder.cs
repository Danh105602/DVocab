using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using DVocab.Infrastructure.Persistence.SeedData;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Persistence;

public static class DbSeeder
{
    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    private static string J(object obj) => JsonSerializer.Serialize(obj, JsonOpts);

    public static async Task SeedAsync(DVocabDbContext db, bool includeBulkPacks = true)
    {
        await db.Database.EnsureCreatedAsync();

        // Ensure fast composite index & OAuth columns on existing SQL Server / PostgreSQL DBs
        if (db.Database.IsSqlServer())
        {
            await db.Database.ExecuteSqlRawAsync("""
                IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_VocabularyItems_DeckId_OrderIndex' AND object_id = OBJECT_ID('VocabularyItems'))
                BEGIN
                    CREATE NONCLUSTERED INDEX IX_VocabularyItems_DeckId_OrderIndex ON VocabularyItems (DeckId, OrderIndex);
                END
                IF COL_LENGTH('Users', 'AvatarUrl') IS NULL ALTER TABLE Users ADD AvatarUrl NVARCHAR(MAX) NULL;
                IF COL_LENGTH('Users', 'AuthProvider') IS NULL ALTER TABLE Users ADD AuthProvider NVARCHAR(32) NOT NULL DEFAULT 'local';
                IF COL_LENGTH('Users', 'ProviderUserId') IS NULL ALTER TABLE Users ADD ProviderUserId NVARCHAR(128) NULL;
                IF COL_LENGTH('Users', 'EmailVerified') IS NULL ALTER TABLE Users ADD EmailVerified BIT NOT NULL DEFAULT 0;
                """);
        }
        else if (db.Database.IsNpgsql())
        {
            await db.Database.ExecuteSqlRawAsync("""
                ALTER TABLE "Users" ADD COLUMN IF NOT EXISTS "AvatarUrl" text NULL;
                ALTER TABLE "Users" ADD COLUMN IF NOT EXISTS "AuthProvider" text NOT NULL DEFAULT 'local';
                ALTER TABLE "Users" ADD COLUMN IF NOT EXISTS "ProviderUserId" text NULL;
                ALTER TABLE "Users" ADD COLUMN IF NOT EXISTS "EmailVerified" boolean NOT NULL DEFAULT false;
                """);
        }
        else if (db.Database.IsSqlite())
        {
            await db.Database.ExecuteSqlRawAsync("PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; PRAGMA busy_timeout=15000;");
        }

        // 1. Seed 4 Languages if missing
        if (!await db.Languages.AnyAsync())
        {
            db.Languages.AddRange(new List<Language>
            {
                new() { Code = "en", Name = "Tiếng Anh", NativeName = "English", Bcp47 = "en-US", FlagCode = "GB", DefaultAzureVoice = "en-US-JennyNeural", ProficiencySystem = "CEFR (A1 · A2 · B1 · B2 · C1 · C2)", AccentColor = "#3b82f6" },
                new() { Code = "ko", Name = "Tiếng Hàn", NativeName = "한국어", Bcp47 = "ko-KR", FlagCode = "KR", DefaultAzureVoice = "ko-KR-SunHiNeural", ProficiencySystem = "TOPIK (1 · 2 · 3 · 4 · 5 · 6)", AccentColor = "#ec4899" },
                new() { Code = "zh", Name = "Tiếng Trung", NativeName = "中文", Bcp47 = "zh-CN", FlagCode = "CN", DefaultAzureVoice = "zh-CN-XiaoxiaoNeural", ProficiencySystem = "HSK (1 · 2 · 3 · 4 · 5 · 6)", AccentColor = "#ef4444" },
                new() { Code = "de", Name = "Tiếng Đức", NativeName = "Deutsch", Bcp47 = "de-DE", FlagCode = "DE", DefaultAzureVoice = "de-DE-KatjaNeural", ProficiencySystem = "Goethe (A1 · A2 · B1 · B2 · C1 · C2)", AccentColor = "#f59e0b" }
            });
            await db.SaveChangesAsync();
        }
        else
        {
            // Keep proficiency system labels updated
            var langs = await db.Languages.ToListAsync();
            foreach (var l in langs)
            {
                l.ProficiencySystem = l.Code switch
                {
                    "en" => "CEFR (A1 · A2 · B1 · B2 · C1 · C2)",
                    "ko" => "TOPIK (1 · 2 · 3 · 4 · 5 · 6)",
                    "zh" => "HSK (1 · 2 · 3 · 4 · 5 · 6)",
                    "de" => "Goethe (A1 · A2 · B1 · B2 · C1 · C2)",
                    _ => l.ProficiencySystem
                };
            }
            await db.SaveChangesAsync();
        }

        // 2. Seed Users if missing
        User demoUser, peer1, peer2, peer3;
        if (!await db.Users.AnyAsync())
        {
            var today = DateOnly.FromDateTime(DateTime.UtcNow);
            demoUser = new User
            {
                Username = "demo", Email = "demo@dvocab.app", DisplayName = "Minh Anh (Bạn)",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Demo@123"), AvatarColor = "#6366f1",
                ActiveLanguageCode = "en", TotalXp = 840, Level = 4, CurrentStreak = 7, LongestStreak = 14,
                StreakFreezes = 2, Gems = 320, DailyGoalXp = 50, LastStudyDateUtc = DateTime.UtcNow.AddHours(-18)
            };
            peer1 = new User
            {
                Username = "linh_polyglot", Email = "linh@dvocab.app", DisplayName = "Khánh Linh",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Demo@123"), AvatarColor = "#ec4899",
                ActiveLanguageCode = "ko", TotalXp = 1450, Level = 5, CurrentStreak = 19, LongestStreak = 25, Gems = 410
            };
            peer2 = new User
            {
                Username = "nam_hsk", Email = "nam@dvocab.app", DisplayName = "Hoàng Nam",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Demo@123"), AvatarColor = "#ef4444",
                ActiveLanguageCode = "zh", TotalXp = 1120, Level = 4, CurrentStreak = 11, LongestStreak = 18, Gems = 260
            };
            peer3 = new User
            {
                Username = "duc_berlin", Email = "duc@dvocab.app", DisplayName = "Quang Đức",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Demo@123"), AvatarColor = "#f59e0b",
                ActiveLanguageCode = "de", TotalXp = 980, Level = 4, CurrentStreak = 9, LongestStreak = 15, Gems = 210
            };
            db.Users.AddRange(demoUser, peer1, peer2, peer3);

            for (int i = 7; i >= 1; i--)
            {
                db.DailyActivityLogs.Add(new DailyActivityLog
                {
                    UserId = demoUser.Id,
                    ActivityDate = today.AddDays(-i),
                    XpEarned = 45 + (i * 11 % 60),
                    WordsReviewed = 12 + i * 2,
                    MinutesStudied = 15 + i * 3,
                    ModesCompletedCsv = "Learn,SrsReview,Listening"
                });
            }
            await db.SaveChangesAsync();
        }
        else
        {
            demoUser = await db.Users.FirstAsync(u => u.Username == "demo");
            peer1 = await db.Users.FirstOrDefaultAsync(u => u.Username == "linh_polyglot") ?? demoUser;
            peer2 = await db.Users.FirstOrDefaultAsync(u => u.Username == "nam_hsk") ?? demoUser;
            peer3 = await db.Users.FirstOrDefaultAsync(u => u.Username == "duc_berlin") ?? demoUser;
        }

        // 2b. Ensure dedicated Admin account (username: "admin", password: "123") always exists
        var adminUser = await db.Users.FirstOrDefaultAsync(u => u.Username == "admin");
        if (adminUser is null)
        {
            adminUser = new User
            {
                Username = "admin",
                Email = "admin@dvocab.vn",
                DisplayName = "Admin DVocab",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("123"),
                AuthProvider = "local",
                EmailVerified = true,
                AvatarColor = "#3b66f5",
                ActiveLanguageCode = "en",
                TotalXp = 5000,
                Level = 10,
                CurrentStreak = 30,
                LongestStreak = 30,
                StreakFreezes = 5,
                Gems = 9999,
                DailyGoalXp = 50,
                LastStudyDateUtc = DateTime.UtcNow
            };
            db.Users.Add(adminUser);
            await db.SaveChangesAsync();
        }
        else if (string.IsNullOrWhiteSpace(adminUser.PasswordHash) || !BCrypt.Net.BCrypt.Verify("123", adminUser.PasswordHash))
        {
            adminUser.PasswordHash = BCrypt.Net.BCrypt.HashPassword("123");
            adminUser.AuthProvider = "local";
            await db.SaveChangesAsync();
        }

        // 3. Seed or Upgrade all 24 Official Level-Based Decks (6 levels x 4 languages = 240 rich words!)
        var canonicalDecks = new List<VocabularyDeck>();
        canonicalDecks.AddRange(EnglishCatalog.BuildDecks());
        canonicalDecks.AddRange(KoreanCatalog.BuildDecks());
        canonicalDecks.AddRange(ChineseCatalog.BuildDecks());
        canonicalDecks.AddRange(GermanCatalog.BuildDecks());

        var canonicalTitles = canonicalDecks.Select(d => d.Title).ToHashSet();
        var existingOfficial = await db.VocabularyDecks
            .Where(d => d.Visibility == DeckVisibility.Official)
            .ToListAsync();

        // Remove legacy official decks that are replaced by the full 24-tier catalog (preserve v4/v5 JsonPackLoader tracks!)
        var legacyDecks = existingOfficial
            .Where(d => !canonicalTitles.Contains(d.Title)
                && !(d.TagsCsv ?? string.Empty).Contains("v8-80k", StringComparison.OrdinalIgnoreCase)
                && !(d.TagsCsv ?? string.Empty).Contains("v7-50k", StringComparison.OrdinalIgnoreCase)
                && !(d.TagsCsv ?? string.Empty).Contains("v6-50k", StringComparison.OrdinalIgnoreCase)
                && !(d.TagsCsv ?? string.Empty).Contains("v5-50k", StringComparison.OrdinalIgnoreCase)
                && !(d.TagsCsv ?? string.Empty).Contains("v4-gvocab", StringComparison.OrdinalIgnoreCase))
            .ToList();
        if (legacyDecks.Count > 0)
        {
            var legacyIds = legacyDecks.Select(d => d.Id).ToList();
            var linkedShared = await db.GroupSharedDecks.Where(sd => legacyIds.Contains(sd.VocabularyDeckId)).ToListAsync();
            if (linkedShared.Count > 0) db.GroupSharedDecks.RemoveRange(linkedShared);
            db.VocabularyDecks.RemoveRange(legacyDecks);
            await db.SaveChangesAsync();
        }

        // Self-heal: deduplicate any official decks sharing the same (LanguageCode, LevelTag),
        // always keeping the newest / largest deck (v8-80k > v7-50k > highest item count).
        {
            var allOfficial = await db.VocabularyDecks
                .Where(d => d.Visibility == DeckVisibility.Official)
                .ToListAsync();
            var itemCountsByDeck = await db.VocabularyItems
                .AsNoTracking()
                .GroupBy(i => i.DeckId)
                .Select(g => new { DeckId = g.Key, Count = g.Count() })
                .ToDictionaryAsync(x => x.DeckId, x => x.Count);

            var dupGroups = allOfficial
                .GroupBy(d => $"{d.LanguageCode.ToLowerInvariant()}|{d.LevelTag.Trim().ToLowerInvariant()}")
                .Where(g => g.Count() > 1)
                .ToList();

            if (dupGroups.Count > 0)
            {
                var toRemove = new List<VocabularyDeck>();
                foreach (var g in dupGroups)
                {
                    var ordered = g
                        .OrderByDescending(d => (d.TagsCsv ?? "").Contains("v8-80k", StringComparison.OrdinalIgnoreCase))
                        .ThenByDescending(d => (d.TagsCsv ?? "").Contains("v7-50k", StringComparison.OrdinalIgnoreCase))
                        .ThenByDescending(d => itemCountsByDeck.GetValueOrDefault(d.Id, 0))
                        .ThenBy(d => d.CreatedAtUtc)
                        .ToList();
                    toRemove.AddRange(ordered.Skip(1));
                }

                if (toRemove.Count > 0)
                {
                    var dupIds = toRemove.Select(d => d.Id).ToList();
                    var shared = await db.GroupSharedDecks.Where(sd => dupIds.Contains(sd.VocabularyDeckId)).ToListAsync();
                    if (shared.Count > 0) db.GroupSharedDecks.RemoveRange(shared);
                    db.VocabularyDecks.RemoveRange(toRemove);
                    await db.SaveChangesAsync();
                }
            }
        }

        var existingKeys = (await db.VocabularyDecks
            .Where(d => d.Visibility == DeckVisibility.Official)
            .Select(d => new { d.LanguageCode, d.LevelTag })
            .ToListAsync())
            .Select(x => $"{x.LanguageCode.ToLowerInvariant()}|{x.LevelTag.Trim().ToLowerInvariant()}")
            .ToHashSet();

        var newlyAddedDecks = new List<VocabularyDeck>();
        foreach (var deck in canonicalDecks)
        {
            var key = $"{deck.LanguageCode.ToLowerInvariant()}|{deck.LevelTag.Trim().ToLowerInvariant()}";
            if (!existingKeys.Contains(key))
            {
                db.VocabularyDecks.Add(deck);
                newlyAddedDecks.Add(deck);
                existingKeys.Add(key);
            }
        }
        if (newlyAddedDecks.Count > 0)
        {
            await db.SaveChangesAsync();
        }

        // 3b. Bulk-import full thousands-of-words JSON packs when running synchronously
        if (includeBulkPacks)
        {
            await JsonPackLoader.ImportJsonPacksAsync(db);
        }

        // Seed starter SRS progress if demoUser has none
        if (!await db.UserWordProgresses.AnyAsync(p => p.UserId == demoUser.Id))
        {
            var starterItems = await db.VocabularyItems
                .OrderBy(i => i.OrderIndex)
                .Take(12)
                .ToListAsync();
            int idx = 0;
            foreach (var item in starterItems)
            {
                db.UserWordProgresses.Add(new UserWordProgress
                {
                    UserId = demoUser.Id,
                    VocabularyItemId = item.Id,
                    MasteryState = idx % 3 == 0 ? WordMasteryState.Mastered : WordMasteryState.Reviewing,
                    EaseFactor = 2.5,
                    IntervalDays = idx % 3 == 0 ? 14 : 3,
                    Repetitions = idx % 3 == 0 ? 4 : 2,
                    CorrectCount = 4,
                    LastReviewedAtUtc = DateTime.UtcNow.AddDays(-2),
                    NextReviewAtUtc = idx % 2 == 0 ? DateTime.UtcNow.AddHours(-2) : DateTime.UtcNow.AddDays(2)
                });
                idx++;
            }
            await db.SaveChangesAsync();
        }

        // 4. Seed all 24 Real-World Reading Passages (4 languages x 6 proficiency levels)
        await ReadingCatalog.EnsureAllLevelPassagesAsync(db);

        // 5. Seed all 24 Authentic International Certification Exams (Cambridge/IELTS A1–C2, HSK 1–6, TOPIK 1–6, Goethe A1–C2)
        await ExamCatalog.EnsureAllLevelExamsAsync(db);

        // 6. Seed 8 Realistic Study Groups (2 per language across EN, ZH, KO, DE) — idempotent by InviteCode
        {
            var existingCodes = (await db.StudyGroups.AsNoTracking().Select(g => g.InviteCode).ToListAsync())
                .ToHashSet(StringComparer.OrdinalIgnoreCase);

            var enC1Deck = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == "en" && d.LevelTag == "C1");
            var enB1Deck = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == "en" && d.LevelTag == "B1");
            var koT3Deck = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == "ko" && d.LevelTag == "TOPIK 3");
            var koT1Deck = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == "ko" && d.LevelTag == "TOPIK 1");
            var zhH4Deck = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == "zh" && d.LevelTag == "HSK 4");
            var zhH2Deck = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == "zh" && d.LevelTag == "HSK 2");
            var deB1Deck = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == "de" && d.LevelTag == "B1");
            var deA2Deck = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == "de" && d.LevelTag == "A2");

            var desiredGroups = new List<StudyGroup>
            {
                new()
                {
                    Name = "IELTS 7.5+ & Speaking Daily",
                    Description = "Luyện từ vựng học thuật A1→C2, chấm phát âm và giữ chuỗi streak 30 ngày không đứt!",
                    LanguageCode = "en", TargetLevel = "B2–C1", InviteCode = "EN-7500", OwnerId = demoUser.Id,
                    Members = new List<StudyGroupMember>
                    {
                        new() { UserId = demoUser.Id, Role = GroupRole.Owner, WeeklyXp = 340 },
                        new() { UserId = peer1.Id, Role = GroupRole.Member, WeeklyXp = 490 },
                        new() { UserId = peer2.Id, Role = GroupRole.Member, WeeklyXp = 280 }
                    },
                    Messages = new List<GroupMessage>
                    {
                        new() { UserId = peer1.Id, SenderName = peer1.DisplayName, SenderAvatarColor = peer1.AvatarColor, Content = "Chào cả nhà! Hôm nay mình vừa xong 20 thẻ SRS Tiếng Anh C1 🔥", SentAtUtc = DateTime.UtcNow.AddHours(-3) },
                        new() { UserId = demoUser.Id, SenderName = demoUser.DisplayName, SenderAvatarColor = demoUser.AvatarColor, Content = "Tuyệt vời! Tối nay 20h cả nhóm cùng vào Phòng Tập trung Pomodoro 25p rồi làm đề IELTS Mock nhé!", SentAtUtc = DateTime.UtcNow.AddHours(-1) }
                    },
                    SharedDecks = enC1Deck != null ? new List<GroupSharedDeck> { new() { VocabularyDeckId = enC1Deck.Id, SharedByUserId = demoUser.Id } } : new()
                },
                new()
                {
                    Name = "Giao tiếp Công sở & TOEIC 800+",
                    Description = "Luyện nghe chép hội thoại công việc, email chuyên nghiệp và đặt mục tiêu 150 XP mỗi ngày.",
                    LanguageCode = "en", TargetLevel = "A2–B1", InviteCode = "EN-8001", OwnerId = peer1.Id,
                    Members = new List<StudyGroupMember>
                    {
                        new() { UserId = peer1.Id, Role = GroupRole.Owner, WeeklyXp = 520 },
                        new() { UserId = peer3.Id, Role = GroupRole.Member, WeeklyXp = 315 }
                    },
                    Messages = new List<GroupMessage>
                    {
                        new() { UserId = peer1.Id, SenderName = peer1.DisplayName, SenderAvatarColor = peer1.AvatarColor, Content = "Good morning team! Mọi người điểm danh giữ lửa sáng nay và thử 1 câu đố từ vựng nhé ⚡", SentAtUtc = DateTime.UtcNow.AddHours(-5) },
                        new() { UserId = peer3.Id, SenderName = peer3.DisplayName, SenderAvatarColor = peer3.AvatarColor, Content = "[CHECKIN] Đức Anh (Berlin) đã điểm danh giữ lửa hôm nay! Chuỗi 🔥 7 ngày (+25 XP cho nhóm).", SentAtUtc = DateTime.UtcNow.AddHours(-2) }
                    },
                    SharedDecks = enB1Deck != null ? new List<GroupSharedDeck> { new() { VocabularyDeckId = enB1Deck.Id, SharedByUserId = peer1.Id } } : new()
                },
                new()
                {
                    Name = "HSK 1–6 & Tập viết Chữ Hán chuẩn Bút thuận",
                    Description = "Phân tích bộ thủ, âm Hán Việt, xem hoạt ảnh cách viết từng nét chữ Hán và thi thử HSK mỗi tuần.",
                    LanguageCode = "zh", TargetLevel = "HSK 4", InviteCode = "ZH-4488", OwnerId = peer2.Id,
                    Members = new List<StudyGroupMember>
                    {
                        new() { UserId = peer2.Id, Role = GroupRole.Owner, WeeklyXp = 540 },
                        new() { UserId = peer1.Id, Role = GroupRole.Member, WeeklyXp = 310 }
                    },
                    Messages = new List<GroupMessage>
                    {
                        new() { UserId = peer2.Id, SenderName = peer2.DisplayName, SenderAvatarColor = peer2.AvatarColor, Content = "大家好! Học chữ Hán kết hợp xem hoạt ảnh từng nét viết trên DVocab nhớ nét cực lâu!", SentAtUtc = DateTime.UtcNow.AddHours(-2) }
                    },
                    SharedDecks = zhH4Deck != null ? new List<GroupSharedDeck> { new() { VocabularyDeckId = zhH4Deck.Id, SharedByUserId = peer2.Id } } : new()
                },
                new()
                {
                    Name = "Nhập môn Tiếng Trung & Giao tiếp HSK 1–2",
                    Description = "Dành cho người mới học Pinyin, 4 thanh điệu và hội thoại mua sắm, ăn uống hằng ngày.",
                    LanguageCode = "zh", TargetLevel = "HSK 1–2", InviteCode = "ZH-1200", OwnerId = peer2.Id,
                    Members = new List<StudyGroupMember>
                    {
                        new() { UserId = peer2.Id, Role = GroupRole.Owner, WeeklyXp = 410 },
                        new() { UserId = demoUser.Id, Role = GroupRole.Member, WeeklyXp = 190 }
                    },
                    Messages = new List<GroupMessage>
                    {
                        new() { UserId = peer2.Id, SenderName = peer2.DisplayName, SenderAvatarColor = peer2.AvatarColor, Content = "你好! Ai mới học thanh 3 hay nhầm với thanh 2 thì vào phần Phát âm nghe mẫu 4 thanh điệu nhé!", SentAtUtc = DateTime.UtcNow.AddHours(-4) },
                        new() { UserId = peer2.Id, SenderName = peer2.DisplayName, SenderAvatarColor = peer2.AvatarColor, Content = "[POMODORO] ⏱️ Hoàng Long (HSK 5) vừa hoàn thành phiên tập trung 25 phút · Mục tiêu: \"Viết 20 chữ Hán HSK 2\" (+50 XP đóng góp cho nhóm!).", SentAtUtc = DateTime.UtcNow.AddHours(-1) }
                    },
                    SharedDecks = zhH2Deck != null ? new List<GroupSharedDeck> { new() { VocabularyDeckId = zhH2Deck.Id, SharedByUserId = peer2.Id } } : new()
                },
                new()
                {
                    Name = "Chinh phục TOPIK 1 → 6 cùng nhau",
                    Description = "Học từ vựng Hán-Hàn, luyện chia đuôi câu kính ngữ và luyện nghe TOPIK mỗi tối.",
                    LanguageCode = "ko", TargetLevel = "TOPIK II", InviteCode = "KO-2026", OwnerId = peer1.Id,
                    Members = new List<StudyGroupMember>
                    {
                        new() { UserId = peer1.Id, Role = GroupRole.Owner, WeeklyXp = 620 },
                        new() { UserId = demoUser.Id, Role = GroupRole.Member, WeeklyXp = 210 },
                        new() { UserId = peer3.Id, Role = GroupRole.Member, WeeklyXp = 195 }
                    },
                    Messages = new List<GroupMessage>
                    {
                        new() { UserId = peer1.Id, SenderName = peer1.DisplayName, SenderAvatarColor = peer1.AvatarColor, Content = "안녕하세요! Nhớ ôn kỹ bộ từ gốc Hán-Hàn từ TOPIK 1 đến TOPIK 6 để nhớ siêu nhanh nhé!", SentAtUtc = DateTime.UtcNow.AddHours(-4) }
                    },
                    SharedDecks = koT3Deck != null ? new List<GroupSharedDeck> { new() { VocabularyDeckId = koT3Deck.Id, SharedByUserId = peer1.Id } } : new()
                },
                new()
                {
                    Name = "Giao tiếp Seoul & Nghe chép K-Drama",
                    Description = "Luyện phản xạ nghe nói tiếng Hàn tự nhiên, học bảng chữ cái Hangul và quy tắc biến âm.",
                    LanguageCode = "ko", TargetLevel = "TOPIK 1–2", InviteCode = "KO-1004", OwnerId = peer1.Id,
                    Members = new List<StudyGroupMember>
                    {
                        new() { UserId = peer1.Id, Role = GroupRole.Owner, WeeklyXp = 385 },
                        new() { UserId = peer2.Id, Role = GroupRole.Member, WeeklyXp = 240 }
                    },
                    Messages = new List<GroupMessage>
                    {
                        new() { UserId = peer1.Id, SenderName = peer1.DisplayName, SenderAvatarColor = peer1.AvatarColor, Content = "오늘도 화이팅! Hôm nay mọi người nghe chép 10 câu giao tiếp quán cà phê cùng nhóm nhé ☕", SentAtUtc = DateTime.UtcNow.AddHours(-3) }
                    },
                    SharedDecks = koT1Deck != null ? new List<GroupSharedDeck> { new() { VocabularyDeckId = koT1Deck.Id, SharedByUserId = peer1.Id } } : new()
                },
                new()
                {
                    Name = "Tiếng Đức A1–C2 Goethe — Der Die Das",
                    Description = "Không còn sợ giống danh từ tiếng Đức! Cùng học bộ màu der/die/das và chia động từ.",
                    LanguageCode = "de", TargetLevel = "Goethe B1", InviteCode = "DE-3011", OwnerId = peer3.Id,
                    Members = new List<StudyGroupMember>
                    {
                        new() { UserId = peer3.Id, Role = GroupRole.Owner, WeeklyXp = 470 },
                        new() { UserId = demoUser.Id, Role = GroupRole.Member, WeeklyXp = 180 }
                    },
                    Messages = new List<GroupMessage>
                    {
                        new() { UserId = peer3.Id, SenderName = peer3.DisplayName, SenderAvatarColor = peer3.AvatarColor, Content = "Hallo zusammen! Mẹo nhỏ: danh từ đuôi -ung, -keit, -heit luôn là giống cái (die) nhé!", SentAtUtc = DateTime.UtcNow.AddHours(-5) }
                    },
                    SharedDecks = deB1Deck != null ? new List<GroupSharedDeck> { new() { VocabularyDeckId = deB1Deck.Id, SharedByUserId = peer3.Id } } : new()
                },
                new()
                {
                    Name = "Du học Nghề Đức A2–B1 & Luyện thi Goethe",
                    Description = "Đồng hành ôn thi chứng chỉ Goethe A2/B1, sửa phát âm Umlaut và chia sẻ kinh nghiệm phỏng vấn.",
                    LanguageCode = "de", TargetLevel = "Goethe A2", InviteCode = "DE-2025", OwnerId = peer3.Id,
                    Members = new List<StudyGroupMember>
                    {
                        new() { UserId = peer3.Id, Role = GroupRole.Owner, WeeklyXp = 510 },
                        new() { UserId = peer2.Id, Role = GroupRole.Member, WeeklyXp = 275 }
                    },
                    Messages = new List<GroupMessage>
                    {
                        new() { UserId = peer3.Id, SenderName = peer3.DisplayName, SenderAvatarColor = peer3.AvatarColor, Content = "Guten Abend! Ai đang ôn Goethe A2 thì bấm vào tab Bộ từ chung để học 15 từ chủ đề nhà ở hôm nay nhé 🇩🇪", SentAtUtc = DateTime.UtcNow.AddHours(-2) }
                    },
                    SharedDecks = deA2Deck != null ? new List<GroupSharedDeck> { new() { VocabularyDeckId = deA2Deck.Id, SharedByUserId = peer3.Id } } : new()
                }
            };

            var toAdd = desiredGroups.Where(g => !existingCodes.Contains(g.InviteCode)).ToList();
            if (toAdd.Count > 0)
            {
                db.StudyGroups.AddRange(toAdd);
                await db.SaveChangesAsync();
            }
        }
        if (legacyDecks.Count > 0)
        {
            // Re-attach fresh official decks to groups whose shared deck was cleared during upgrade
            var groups = await db.StudyGroups.Include(g => g.SharedDecks).ToListAsync();
            foreach (var g in groups)
            {
                if (g.SharedDecks.Count == 0)
                {
                    var match = await db.VocabularyDecks.FirstOrDefaultAsync(d => d.LanguageCode == g.LanguageCode && d.Visibility == DeckVisibility.Official);
                    if (match != null)
                    {
                        db.GroupSharedDecks.Add(new GroupSharedDeck
                        {
                            StudyGroupId = g.Id,
                            VocabularyDeckId = match.Id,
                            SharedByUserId = g.OwnerId
                        });
                    }
                }
            }
            await db.SaveChangesAsync();
        }
    }
}
