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

        // Remove legacy official decks that are replaced by the full 24-tier catalog
        var legacyDecks = existingOfficial.Where(d => !canonicalTitles.Contains(d.Title)).ToList();
        if (legacyDecks.Count > 0)
        {
            var legacyIds = legacyDecks.Select(d => d.Id).ToList();
            var linkedShared = await db.GroupSharedDecks.Where(sd => legacyIds.Contains(sd.VocabularyDeckId)).ToListAsync();
            if (linkedShared.Count > 0) db.GroupSharedDecks.RemoveRange(linkedShared);
            db.VocabularyDecks.RemoveRange(legacyDecks);
            await db.SaveChangesAsync();
        }

        var existingTitles = await db.VocabularyDecks
            .Where(d => d.Visibility == DeckVisibility.Official)
            .Select(d => d.Title)
            .ToListAsync();
        var existingSet = existingTitles.ToHashSet();

        var newlyAddedDecks = new List<VocabularyDeck>();
        foreach (var deck in canonicalDecks)
        {
            if (!existingSet.Contains(deck.Title))
            {
                db.VocabularyDecks.Add(deck);
                newlyAddedDecks.Add(deck);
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

        // 4. Seed Reading Passages if missing
        if (!await db.ReadingPassages.AnyAsync())
        {
            db.ReadingPassages.AddRange(CreateReadingPassages());
            await db.SaveChangesAsync();
        }

        // 5. Seed Official Mock Exams (including full 24 exams across 4 languages x 6 levels!)
        if (!await db.Exams.AnyAsync())
        {
            db.Exams.AddRange(CreateMockExams());
            await db.SaveChangesAsync();
        }
        await ExamCatalog.EnsureAllLevelExamsAsync(db);

        // 6. Seed Study Groups if missing
        if (!await db.StudyGroups.AnyAsync())
        {
            var enDeck = await db.VocabularyDecks.FirstAsync(d => d.LanguageCode == "en" && d.LevelTag == "C1");
            var koDeck = await db.VocabularyDecks.FirstAsync(d => d.LanguageCode == "ko" && d.LevelTag == "TOPIK 3");
            var zhDeck = await db.VocabularyDecks.FirstAsync(d => d.LanguageCode == "zh" && d.LevelTag == "HSK 4");
            var deDeck = await db.VocabularyDecks.FirstAsync(d => d.LanguageCode == "de" && d.LevelTag == "B1");

            var groups = new List<StudyGroup>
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
                        new() { UserId = demoUser.Id, SenderName = demoUser.DisplayName, SenderAvatarColor = demoUser.AvatarColor, Content = "Tuyệt vời! Tối nay 20h cả nhóm cùng làm đề IELTS Mini Mock Test nhé!", SentAtUtc = DateTime.UtcNow.AddHours(-1) }
                    },
                    SharedDecks = new List<GroupSharedDeck> { new() { VocabularyDeckId = enDeck.Id, SharedByUserId = demoUser.Id } }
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
                    SharedDecks = new List<GroupSharedDeck> { new() { VocabularyDeckId = koDeck.Id, SharedByUserId = peer1.Id } }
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
                    SharedDecks = new List<GroupSharedDeck> { new() { VocabularyDeckId = zhDeck.Id, SharedByUserId = peer2.Id } }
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
                    SharedDecks = new List<GroupSharedDeck> { new() { VocabularyDeckId = deDeck.Id, SharedByUserId = peer3.Id } }
                }
            };
            db.StudyGroups.AddRange(groups);
            await db.SaveChangesAsync();
        }
        else if (legacyDecks.Count > 0)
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

    private static List<ReadingPassage> CreateReadingPassages() => new()
    {
        new ReadingPassage
        {
            LanguageCode = "en",
            Title = "The Science Behind Daily Learning Streaks",
            LevelTag = "B2",
            Topic = "Tâm lý học & Học tập",
            ContentText = "Consistency is often more powerful than intensity when mastering a new language. Research in cognitive psychology shows that spending fifteen focused minutes every day creates resilient neural pathways. Spaced repetition acts as a catalyst for long-term memory, helping learners retain vocabulary without feeling overwhelmed. When learners collaborate in small study groups, accountability keeps their daily streak alive even on busy days.",
            PhoneticText = "",
            TranslationVi = "Sự đều đặn thường mạnh mẽ hơn cường độ cao khi chinh phục một ngoại ngữ mới. Nghiên cứu tâm lý học nhận thức cho thấy dành 15 phút tập trung mỗi ngày tạo nên các liên kết thần kinh bền vững. Lặp ngắt quãng đóng vai trò chất xúc tác cho trí nhớ dài hạn, giúp người học giữ từ vựng mà không bị quá tải. Khi người học cộng tác trong các nhóm nhỏ, tinh thần trách nhiệm giúp giữ chuỗi streak mỗi ngày ngay cả trong những ngày bận rộn.",
            GlossaryJson = J(new[]
            {
                new ReadingGlossaryEntryDto { Word = "Consistency", Phonetic = "/kənˈsɪs.tən.si/", MeaningVi = "Sự kiên định, đều đặn", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "resilient", Phonetic = "/rɪˈzɪl.jənt/", MeaningVi = "Bền vững, kiên cường", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "catalyst", Phonetic = "/ˈkæt.əl.ɪst/", MeaningVi = "Chất xúc tác", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "retain", Phonetic = "/rɪˈteɪn/", MeaningVi = "Lưu giữ, ghi nhớ", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "collaborate", Phonetic = "/kəˈlæb.ə.reɪt/", MeaningVi = "Cộng tác, học cùng nhau", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "accountability", Phonetic = "/əˌkaʊn.təˈbɪl.ə.ti/", MeaningVi = "Tinh thần trách nhiệm", PartOfSpeech = "noun" }
            }),
            QuestionsJson = J(new[]
            {
                new ReadingQuestionDto { Id = "en-q1", Question = "According to the passage, what is often more powerful than intensity?", Options = new() { "Memorizing long lists once a month", "Daily consistency", "Watching movies without subtitles", "Studying only before exams" }, CorrectIndex = 1, ExplanationVi = "Câu đầu bài khẳng định: 'Consistency is often more powerful than intensity'." },
                new ReadingQuestionDto { Id = "en-q2", Question = "What role does spaced repetition play?", Options = new() { "It replaces speaking practice", "It acts as a catalyst for long-term memory", "It increases stress", "It shortens study groups" }, CorrectIndex = 1, ExplanationVi = "Đoạn văn nêu rõ: 'Spaced repetition acts as a catalyst for long-term memory'." }
            }),
            EstimatedMinutes = 4, XpReward = 40
        },
        new ReadingPassage
        {
            LanguageCode = "ko",
            Title = "서울의 작은 카페에서 한국어 공부하기",
            LevelTag = "TOPIK 2",
            Topic = "Đời sống Seoul",
            ContentText = "주말마다 저는 집 근처의 조용한 카페에 갑니다. 이 카페는 분위기가 아주 좋고 커피도 맛있어서 제가 가장 좋아하는 곳입니다. 저는 오늘 친구와 함께 토픽 시험을 준비하기로 약속했습니다. 새로운 단어를 매일 복습하고 서로 질문하면 한국어를 더 쉽게 이해할 수 있습니다.",
            PhoneticText = "Jumalmada jeoneun jip geuncheoui joyonghan kapee gamnida. I kapeneun bunwigiga aju joko keopido masisseoseo jega gajang joahaneun gosimnida. Jeoneun oneul chinguwa hamkke topik siheomeul junbihagiro yaksokhaesseumnida.",
            TranslationVi = "Mỗi cuối tuần tôi đều đến quán cà phê yên tĩnh gần nhà. Quán này có bầu không khí rất tuyệt và cà phê cũng ngon nên là nơi tôi thích nhất. Hôm nay tôi đã hẹn cùng bạn ôn thi TOPIK. Nếu mỗi ngày ôn tập từ mới và hỏi nhau thì có thể hiểu tiếng Hàn dễ dàng hơn.",
            GlossaryJson = J(new[]
            {
                new ReadingGlossaryEntryDto { Word = "분위기", Phonetic = "bunwigi", MeaningVi = "Bầu không khí", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "준비하기로", Phonetic = "junbihagiro", MeaningVi = "Quyết định/hẹn chuẩn bị", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "약속했습니다", Phonetic = "yaksokhaesseumnida", MeaningVi = "Đã hứa hẹn", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "복습하고", Phonetic = "bokseuphago", MeaningVi = "Ôn tập và...", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "이해할", Phonetic = "ihaehal", MeaningVi = "Hiểu", PartOfSpeech = "동사" }
            }),
            QuestionsJson = J(new[]
            {
                new ReadingQuestionDto { Id = "ko-q1", Question = "글쓴이는 왜 이 카페를 가장 좋아합니까? (Vì sao tác giả thích quán cà phê này nhất?)", Options = new() { "가격이 가장 싸서", "분위기가 좋고 커피가 맛있어서", "친구가 일하는 곳이라서", "집에서 멀어서" }, CorrectIndex = 1, ExplanationVi = "Trong bài viết: '분위기가 아주 좋고 커피도 맛있어서' (không khí rất tốt và cà phê ngon)." },
                new ReadingQuestionDto { Id = "ko-q2", Question = "오늘 글쓴이는 친구와 무엇을 하기로 약속했습니까?", Options = new() { "영화를 보기", "토픽 시험을 준비하기", "쇼핑하기", "운동하기" }, CorrectIndex = 1, ExplanationVi = "Câu 3: '친구와 함께 토픽 시험을 준비하기로 약속했습니다' (hẹn cùng ôn thi TOPIK)." }
            }),
            EstimatedMinutes = 5, XpReward = 45
        },
        new ReadingPassage
        {
            LanguageCode = "zh",
            Title = "坚持学习汉语的秘诀",
            LevelTag = "HSK 3",
            Topic = "Kinh nghiệm học tập",
            ContentText = "很多学生觉得汉字很难，但其实只要找到好方法，学习汉语会变得很有趣。我每天早上都会花二十分钟复习生词，并且和学习小组的朋友交流。好的学习环境加上每天的坚持，让我在半年内就顺利通过了HSK三级考试。",
            PhoneticText = "Hěnduō xuéshēng juéde Hànzì hěn nán, dàn qíshí zhǐyào zhǎodào hǎo fāngfǎ, xuéxí Hànyǔ huì biànde hěn yǒuqù. Wǒ měitiān zǎoshang dōu huì huā èrshí fēnzhōng fùxí shēngcí, bìngqiě hé xuéxí xiǎozǔ de péngyou jiāoliú.",
            TranslationVi = "Nhiều học viên thấy chữ Hán rất khó, nhưng thật ra chỉ cần tìm được phương pháp tốt thì học tiếng Trung sẽ trở nên rất thú vị. Mỗi sáng tôi đều dành 20 phút ôn từ mới và giao lưu với bạn bè trong nhóm học. Môi trường học tốt cộng với sự kiên trì mỗi ngày giúp tôi đỗ HSK 3 thuận lợi chỉ trong nửa năm.",
            GlossaryJson = J(new[]
            {
                new ReadingGlossaryEntryDto { Word = "坚持", Phonetic = "jiānchí", MeaningVi = "Kiên trì", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "学习", Phonetic = "xuéxí", MeaningVi = "Học tập", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "交流", Phonetic = "jiāoliú", MeaningVi = "Giao lưu, trao đổi", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "环境", Phonetic = "huánjìng", MeaningVi = "Môi trường", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "复习", Phonetic = "fùxí", MeaningVi = "Ôn tập", PartOfSpeech = "动词" }
            }),
            QuestionsJson = J(new[]
            {
                new ReadingQuestionDto { Id = "zh-q1", Question = "作者每天早上花多长时间复习生词？ (Tác giả dành bao lâu mỗi sáng để ôn từ mới?)", Options = new() { "十分钟", "二十分钟", "一个小时", "两小时" }, CorrectIndex = 1, ExplanationVi = "Câu 2: '我每天早上都会花二十分钟复习生词' (20 phút)." },
                new ReadingQuestionDto { Id = "zh-q2", Question = "作者在多长时间内通过了HSK三级考试？", Options = new() { "一个月", "三个月", "半年 (nửa năm)", "两年" }, CorrectIndex = 2, ExplanationVi = "Câu cuối: '在半年内就顺利通过了HSK三级考试'." }
            }),
            EstimatedMinutes = 5, XpReward = 45
        },
        new ReadingPassage
        {
            LanguageCode = "de",
            Title = "Ein neues Erlebnis in Berlin",
            LevelTag = "A2–B1",
            Topic = "Cuộc sống tại Đức",
            ContentText = "Letzten Sommer habe ich eine wichtige Entscheidung getroffen: Ich bin für einen Sprachkurs nach Berlin gefahren. Am Anfang war es nicht einfach, alle Menschen schnell zu verstehen, aber meine Lehrerin konnte jede Grammatikregel sehr klar erklären. Durch meine Lerngruppe habe ich viele internationale Freunde kennengelernt und wertvolle Erfahrung gesammelt.",
            PhoneticText = "",
            TranslationVi = "Mùa hè năm ngoái tôi đã đưa ra một quyết định quan trọng: tôi đã đến Berlin tham gia một khóa học tiếng. Ban đầu thật không dễ để hiểu nhanh mọi người, nhưng cô giáo đã giải thích mọi quy tắc ngữ pháp rất rõ ràng. Nhờ nhóm học tập, tôi đã làm quen nhiều bạn bè quốc tế và tích lũy được kinh nghiệm quý báu.",
            GlossaryJson = J(new[]
            {
                new ReadingGlossaryEntryDto { Word = "Entscheidung", Phonetic = "/ɛntˈʃaɪ̯dʊŋ/", MeaningVi = "Sự quyết định (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "verstehen", Phonetic = "/fɛɐ̯ˈʃteːən/", MeaningVi = "Hiểu", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "erklären", Phonetic = "/ɛɐ̯ˈklɛːʁən/", MeaningVi = "Giải thích", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Erfahrung", Phonetic = "/ɛɐ̯ˈfaːʁʊŋ/", MeaningVi = "Kinh nghiệm (die)", PartOfSpeech = "Nomen (f.)" }
            }),
            QuestionsJson = J(new[]
            {
                new ReadingQuestionDto { Id = "de-q1", Question = "Warum ist der Autor nach Berlin gefahren? (Tại sao tác giả đến Berlin?)", Options = new() { "Für einen Urlaub am Strand", "Für einen Sprachkurs", "Für ein Fußballspiel", "Für ein Konzert" }, CorrectIndex = 1, ExplanationVi = "Câu 1: 'Ich bin für einen Sprachkurs nach Berlin gefahren' (để tham gia khóa học tiếng)." },
                new ReadingQuestionDto { Id = "de-q2", Question = "Wie hat die Lehrerin die Grammatikregeln erklärt?", Options = new() { "Sehr kompliziert", "Gar nicht", "Sehr klar", "Zu schnell" }, CorrectIndex = 2, ExplanationVi = "Câu 2: 'meine Lehrerin konnte jede Grammatikregel sehr klar erklären'." }
            }),
            EstimatedMinutes = 5, XpReward = 45
        }
    };

    private static List<Exam> CreateMockExams() => new()
    {
        new Exam
        {
            LanguageCode = "en", Title = "IELTS Mini Mock Test — Academic Core",
            Description = "Đề thi tổng hợp 4 phần: Từ vựng học thuật, Nghe hiểu, Đọc hiểu và Chọn câu chuẩn ngữ pháp.",
            LevelTag = "B2–C1", ExamType = "IELTS Mini", DurationMinutes = 10, PassScorePercent = 70, XpReward = 90,
            Questions = new List<ExamQuestion>
            {
                new() { OrderIndex = 0, Section = ExamSkillSection.Vocabulary, Prompt = "Which word best means 'able to recover quickly from difficulties'?", OptionsJson = J(new[] { "Fragile", "Resilient", "Ubiquitous", "Hesitant" }), CorrectAnswer = "Resilient", ExplanationVi = "'Resilient' mang nghĩa kiên cường, phục hồi nhanh sau khó khăn.", Points = 20 },
                new() { OrderIndex = 1, Section = ExamSkillSection.Vocabulary, Prompt = "Choose the best collocation: 'Planting trees can help ___ climate change risks.'", OptionsJson = J(new[] { "mitigate", "articulate", "collaborate", "hesitate" }), CorrectAnswer = "mitigate", ExplanationVi = "'Mitigate risks' là collocation chuẩn mang nghĩa giảm nhẹ rủi ro.", Points = 20 },
                new() { OrderIndex = 2, Section = ExamSkillSection.Listening, Prompt = "Nghe đoạn âm thanh và chọn mục tiêu chính của nhóm dự án:", AudioText = "Our biggest milestone this quarter is to streamline the mobile onboarding workflow before Friday.", OptionsJson = J(new[] { "Hire new interns", "Streamline the mobile onboarding workflow", "Cancel the Friday meeting", "Move to a new office" }), CorrectAnswer = "Streamline the mobile onboarding workflow", ExplanationVi = "Câu nghe: 'Our biggest milestone... is to streamline the mobile onboarding workflow'.", Points = 20 },
                new() { OrderIndex = 3, Section = ExamSkillSection.Reading, PassageExcerpt = "Remote work acted as a catalyst for digital transformation across traditional industries.", Prompt = "In this sentence, 'catalyst' is closest in meaning to:", OptionsJson = J(new[] { "An obstacle", "A trigger for rapid change", "A financial loss", "A strict regulation" }), CorrectAnswer = "A trigger for rapid change", ExplanationVi = "'Catalyst' nghĩa là chất xúc tác / nhân tố thúc đẩy sự thay đổi nhanh.", Points = 20 },
                new() { OrderIndex = 4, Section = ExamSkillSection.Writing, Prompt = "Chọn câu viết đúng ngữ pháp và tự nhiên nhất:", OptionsJson = J(new[] { "She is a articulate speaker who inspire everyone.", "She is an articulate speaker who inspires everyone.", "She are articulate speaker inspiring everyone.", "She is an articulate speak who inspires everyone." }), CorrectAnswer = "She is an articulate speaker who inspires everyone.", ExplanationVi = "Trước nguyên âm 'a' dùng mạo từ 'an', và động từ chia ngôi thứ 3 số ít 'inspires'.", Points = 20 }
            }
        },
        new Exam
        {
            LanguageCode = "ko", Title = "TOPIK I–II Mini Mock Test",
            Description = "Kiểm tra từ vựng Hán-Hàn, nghe hội thoại thực tế và chọn kính ngữ phù hợp.",
            LevelTag = "TOPIK 2", ExamType = "TOPIK Mock", DurationMinutes = 10, PassScorePercent = 70, XpReward = 90,
            Questions = new List<ExamQuestion>
            {
                new() { OrderIndex = 0, Section = ExamSkillSection.Vocabulary, Prompt = "Từ '약속하다' (約束) có nghĩa tiếng Việt là gì?", OptionsJson = J(new[] { "Chuẩn bị", "Hứa hẹn / Hẹn gặp", "Đề xuất", "Hiểu bài" }), CorrectAnswer = "Hứa hẹn / Hẹn gặp", ExplanationVi = "약속하다 (Ước Thúc) mang nghĩa hứa hẹn hoặc hẹn gặp.", Points = 25 },
                new() { OrderIndex = 1, Section = ExamSkillSection.Listening, Prompt = "Nghe câu tiếng Hàn và chọn nơi người nói sẽ đến:", AudioText = "내일 오후에 친구와 분위기 좋은 카페에서 만나기로 약속했어요.", OptionsJson = J(new[] { "Thư viện (도서관)", "Quán cà phê (카페)", "Bệnh viện (병원)", "Sân bay (공항)" }), CorrectAnswer = "Quán cà phê (카페)", ExplanationVi = "Trong câu có cụm '분위기 좋은 카페에서 만나기로 약속했어요' (hẹn gặp ở quán cà phê).", Points = 25 },
                new() { OrderIndex = 2, Section = ExamSkillSection.Reading, PassageExcerpt = "한국어를 잘하기 위해 매일 열심히 노력해요.", Prompt = "Người nói làm gì mỗi ngày?", OptionsJson = J(new[] { "Chơi game", "Nỗ lực học tiếng Hàn", "Đi du lịch", "Ngủ trưa" }), CorrectAnswer = "Nỗ lực học tiếng Hàn", ExplanationVi = "'열심히 노력해요' = nỗ lực chăm chỉ.", Points = 25 },
                new() { OrderIndex = 3, Section = ExamSkillSection.Writing, Prompt = "Đuôi câu lịch sự thân mật (해요체) đúng của '준비하다' là:", OptionsJson = J(new[] { "준비해요", "준비하요", "준비어요", "준비아요" }), CorrectAnswer = "준비해요", ExplanationVi = "Động từ kết thúc bằng 하다 luôn chia 해요체 thành 해요 → 준비해요.", Points = 25 }
            }
        },
        new Exam
        {
            LanguageCode = "zh", Title = "HSK 3–4 Tổng hợp chuẩn định dạng",
            Description = "Kiểm tra nhận diện Hán tự, Pinyin, lượng từ, nghe câu và đọc hiểu HSK.",
            LevelTag = "HSK 3–4", ExamType = "HSK Mock", DurationMinutes = 10, PassScorePercent = 70, XpReward = 90,
            Questions = new List<ExamQuestion>
            {
                new() { OrderIndex = 0, Section = ExamSkillSection.Vocabulary, Prompt = "Pinyin đúng của từ '坚持' (Kiên trì) là gì?", OptionsJson = J(new[] { "jiānchí", "jiāoliú", "juédìng", "jīngyàn" }), CorrectAnswer = "jiānchí", ExplanationVi = "坚持 đọc là jiānchí (thanh 1 - thanh 2), nghĩa là Kiên trì.", Points = 25 },
                new() { OrderIndex = 1, Section = ExamSkillSection.Vocabulary, Prompt = "Chọn lượng từ đúng cho câu: '请给我一___冰咖啡。'", OptionsJson = J(new[] { "本 (běn)", "杯 (bēi)", "条 (tiáo)", "张 (zhāng)" }), CorrectAnswer = "杯 (bēi)", ExplanationVi = "杯 (bēi) là lượng từ cho cốc/ly đồ uống (cà phê, trà, nước).", Points = 25 },
                new() { OrderIndex = 2, Section = ExamSkillSection.Listening, Prompt = "Nghe câu tiếng Trung và chọn ý đúng:", AudioText = "只要每天坚持练习，你一定会成功。", OptionsJson = J(new[] { "Chỉ cần kiên trì luyện tập mỗi ngày, bạn nhất định sẽ thành công.", "Hôm nay trời mưa nên tôi ở nhà.", "Tôi thích uống cà phê ở thư viện.", "Cuối tuần tôi không có thời gian." }), CorrectAnswer = "Chỉ cần kiên trì luyện tập mỗi ngày, bạn nhất định sẽ thành công.", ExplanationVi = "只要...就/一定... (Chỉ cần... nhất định sẽ...).", Points = 25 },
                new() { OrderIndex = 3, Section = ExamSkillSection.Reading, PassageExcerpt = "手机支付在中国非常方便。", Prompt = "Từ '方便' trong câu trên có nghĩa là gì?", OptionsJson = J(new[] { "Đắt đỏ", "Thuận tiện", "Nguy hiểm", "Chậm chạp" }), CorrectAnswer = "Thuận tiện", ExplanationVi = "方便 (fāngbiàn - Phương tiện) nghĩa là thuận tiện, tiện lợi.", Points = 25 }
            }
        },
        new Exam
        {
            LanguageCode = "de", Title = "Goethe-Zertifikat A2–B1 Mini Mock",
            Description = "Kiểm tra mạo từ Der/Die/Das, chia thì Perfekt, nghe hiểu và đọc hiểu tiếng Đức.",
            LevelTag = "A2–B1", ExamType = "Goethe Mock", DurationMinutes = 10, PassScorePercent = 70, XpReward = 90,
            Questions = new List<ExamQuestion>
            {
                new() { OrderIndex = 0, Section = ExamSkillSection.Vocabulary, Prompt = "Chọn mạo từ đúng cho danh từ '___ Entscheidung' (Sự quyết định):", OptionsJson = J(new[] { "der", "die", "das", "den" }), CorrectAnswer = "die", ExplanationVi = "Mọi danh từ tiếng Đức kết thúc bằng -ung luôn là giống cái (die).", Points = 25 },
                new() { OrderIndex = 1, Section = ExamSkillSection.Vocabulary, Prompt = "Dạng Perfekt đúng của động từ 'verstehen' là:", OptionsJson = J(new[] { "hat geverstanden", "hat verstanden", "ist verstanden", "hat verstehte" }), CorrectAnswer = "hat verstanden", ExplanationVi = "Động từ có tiền tố không tách ver- không thêm 'ge-' ở Partizip II → hat verstanden.", Points = 25 },
                new() { OrderIndex = 2, Section = ExamSkillSection.Listening, Prompt = "Nghe câu tiếng Đức và chọn ý nghĩa chính xác:", AudioText = "Ich wünsche dir viel Erfolg bei der Goethe-Prüfung!", OptionsJson = J(new[] { "Chúc bạn nhiều thành công trong kỳ thi Goethe!", "Tàu khởi hành lúc 8 giờ sáng.", "Cho tôi xin hóa đơn thanh toán.", "Tôi sống ở trung tâm Berlin." }), CorrectAnswer = "Chúc bạn nhiều thành công trong kỳ thi Goethe!", ExplanationVi = "'Viel Erfolg bei der Prüfung!' = Chúc nhiều thành công trong kỳ thi!", Points = 25 },
                new() { OrderIndex = 3, Section = ExamSkillSection.Reading, PassageExcerpt = "Die Reise nach München war ein unvergessliches Erlebnis.", Prompt = "Từ 'das Erlebnis' có nghĩa là gì?", OptionsJson = J(new[] { "Nhà ga", "Hóa đơn", "Trải nghiệm", "Quyết định" }), CorrectAnswer = "Trải nghiệm", ExplanationVi = "das Erlebnis (Pl. die Erlebnisse) mang nghĩa trải nghiệm.", Points = 25 }
            }
        }
    };
}
