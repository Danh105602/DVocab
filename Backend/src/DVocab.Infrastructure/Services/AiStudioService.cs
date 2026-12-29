using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;
using DVocab.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace DVocab.Infrastructure.Services;

public class AiStudioService : IAiStudioService
{
    private readonly DVocabDbContext _db;
    private readonly ISrsAndStreakService _streak;
    private readonly IHttpClientFactory _httpFactory;
    private readonly IConfiguration _config;

    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    public AiStudioService(
        DVocabDbContext db,
        ISrsAndStreakService streak,
        IHttpClientFactory httpFactory,
        IConfiguration config)
    {
        _db = db;
        _streak = streak;
        _httpFactory = httpFactory;
        _config = config;
    }

    public async Task<RoleplayTurnResponse> ReplyRoleplayAsync(Guid userId, RoleplayTurnRequest request)
    {
        var lang = (request.LanguageCode ?? "en").Trim().ToLowerInvariant();
        var userMsg = (request.UserMessage ?? "").Trim();
        var apiKey = _config["OpenAI:ApiKey"] ?? Environment.GetEnvironmentVariable("OPENAI_API_KEY");
        var model = _config["OpenAI:Model"] ?? "gpt-4o-mini";

        // Attempt live OpenAI coach if API key is configured
        if (!string.IsNullOrWhiteSpace(apiKey) && userMsg.Length > 0)
        {
            try
            {
                var client = _httpFactory.CreateClient("OpenAI");
                client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);

                var sysPrompt = $"You are a warm native {lang.ToUpperInvariant()} conversation partner & tutor in scenario '{request.ScenarioTitle}' (level {request.LevelTag}). " +
                    "Respond ONLY in JSON with keys: aiReplyTarget (in target language), aiReplyPhonetic (IPA/Pinyin/Romanization), aiReplyVi (Vietnamese translation), " +
                    "naturalSuggestion (more natural native phrasing of the user's message), feedbackVi (concise Vietnamese feedback on grammar/vocab), fluencyScore (0-100 integer), suggestedNextReplies (array of 3 short reply hints in target language).";

                var body = new
                {
                    model,
                    response_format = new { type = "json_object" },
                    messages = new[]
                    {
                        new { role = "system", content = sysPrompt },
                        new { role = "user", content = userMsg }
                    }
                };
                var httpRes = await client.PostAsync(
                    "https://api.openai.com/v1/chat/completions",
                    new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json"));

                if (httpRes.IsSuccessStatusCode)
                {
                    using var doc = JsonDocument.Parse(await httpRes.Content.ReadAsStringAsync());
                    var content = doc.RootElement.GetProperty("choices")[0].GetProperty("message").GetProperty("content").GetString();
                    if (!string.IsNullOrWhiteSpace(content))
                    {
                        using var parsed = JsonDocument.Parse(content);
                        var r = parsed.RootElement;
                        var score = r.TryGetProperty("fluencyScore", out var sc) ? Math.Clamp(sc.GetInt32(), 45, 100) : 82;
                        var streak = await _streak.AwardXpAndUpdateStreakAsync(userId, 12, 1, 2, "AiRoleplay");
                        var hints = r.TryGetProperty("suggestedNextReplies", out var arr) && arr.ValueKind == JsonValueKind.Array
                            ? arr.EnumerateArray().Select(x => x.GetString() ?? "").Where(x => !string.IsNullOrWhiteSpace(x)).Take(3).ToList()
                            : new List<string>();

                        return new RoleplayTurnResponse(
                            r.GetProperty("aiReplyTarget").GetString() ?? "",
                            r.TryGetProperty("aiReplyPhonetic", out var ph) ? ph.GetString() ?? "" : "",
                            r.GetProperty("aiReplyVi").GetString() ?? "",
                            r.TryGetProperty("naturalSuggestion", out var ns) ? ns.GetString() ?? "" : "",
                            r.TryGetProperty("feedbackVi", out var fb) ? fb.GetString() ?? "" : "",
                            score,
                            hints,
                            12,
                            "OpenAI Tutor",
                            streak);
                    }
                }
            }
            catch
            {
                // Clean deterministic roleplay coach fallback below
            }
        }

        // Rich deterministic multi-turn scenario engine for EN / ZH / KO / DE
        var (reply, phonetic, replyVi, natural, feedback, hintsOut) = BuildScenarioReply(lang, request.ScenarioId, userMsg, request.TurnIndex);
        var wordCount = userMsg.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
        var baseScore = lang is "zh" or "ko"
            ? Math.Clamp(68 + Math.Min(26, userMsg.Length * 2), 60, 96)
            : Math.Clamp(66 + Math.Min(28, wordCount * 4), 60, 96);

        var streakRes = await _streak.AwardXpAndUpdateStreakAsync(userId, 12, 1, 2, "AiRoleplay");
        return new RoleplayTurnResponse(reply, phonetic, replyVi, natural, feedback, baseScore, hintsOut, 12, "DVocab Scenario Coach", streakRes);
    }

    public async Task<EssayRubricResponse> GradeEssayAsync(Guid userId, EssayRubricRequest request)
    {
        var lang = (request.LanguageCode ?? "en").Trim().ToLowerInvariant();
        var text = (request.EssayText ?? "").Trim();
        var isCjk = lang is "zh" or "ko";
        var count = isCjk
            ? text.Count(c => !char.IsWhiteSpace(c))
            : text.Split(new[] { ' ', '\n', '\r', '\t' }, StringSplitOptions.RemoveEmptyEntries).Length;

        var sentences = text.Split(new[] { '.', '!', '?', '。', '！', '？' }, StringSplitOptions.RemoveEmptyEntries)
            .Select(s => s.Trim()).Where(s => s.Length > 2).ToList();

        var connectors = lang switch
        {
            "en" => new[] { "however", "moreover", "furthermore", "therefore", "although", "consequently", "in addition", "for instance", "because", "while" },
            "zh" => new[] { "因为", "所以", "但是", "虽然", "而且", "此外", "因此", "不过", "首先", "最后" },
            "ko" => new[] { "하지만", "그러나", "따라서", "게다가", "때문에", "먼저", "또한", "결론적으로", "반면에" },
            _ => new[] { "jedoch", "außerdem", "deshalb", "obwohl", "trotzdem", "einerseits", "andererseits", "weil", "darüber hinaus" }
        };

        var lower = text.ToLowerInvariant();
        var connectorHits = connectors.Count(c => lower.Contains(c));
        var uniqueTokens = isCjk
            ? text.Where(c => !char.IsWhiteSpace(c) && !char.IsPunctuation(c)).Distinct().Count()
            : Regex.Matches(lower, "[a-zäöüß]+").Select(m => m.Value).Distinct().Count();
        var lexicalDiversity = count > 0 ? Math.Min(1.0, (double)uniqueTokens / Math.Max(1, count)) : 0;

        var targetLen = isCjk ? 120 : 140;
        var lenRatio = Math.Min(1.0, (double)count / targetLen);

        double maxScale = request.ExamSystem.Contains("IELTS", StringComparison.OrdinalIgnoreCase) ? 9.0 : 100.0;
        double c1Raw = Math.Clamp(0.48 + lenRatio * 0.36 + (sentences.Count >= 4 ? 0.12 : 0.04), 0.35, 0.96);
        double c2Raw = Math.Clamp(0.45 + Math.Min(0.35, connectorHits * 0.09) + (sentences.Count >= 3 ? 0.12 : 0.03), 0.35, 0.95);
        double c3Raw = Math.Clamp(0.44 + lexicalDiversity * 0.42 + (lenRatio * 0.10), 0.35, 0.95);
        double c4Raw = Math.Clamp(0.50 + (sentences.Count >= 3 ? 0.22 : 0.08) + Math.Min(0.20, connectorHits * 0.06), 0.35, 0.94);

        double Scale(double r) => maxScale == 9.0
            ? Math.Round(r * 9.0 * 2.0, MidpointRounding.AwayFromZero) / 2.0
            : Math.Round(r * 25.0, 1);

        var (n1, n2, n3, n4) = request.ExamSystem.ToUpperInvariant() switch
        {
            var s when s.Contains("IELTS") => ("Task Achievement / Response", "Coherence & Cohesion", "Lexical Resource", "Grammatical Range & Accuracy"),
            var s when s.Contains("HSK") => ("Nội dung & Đúng chủ đề (内容完整)", "Mạch lạc & Liên kết câu (连贯性)", "Từ vựng HSK & Cách diễn đạt (词汇)", "Ngữ pháp & Chữ Hán (语法与汉字)"),
            var s when s.Contains("TOPIK") => ("Hoàn thành yêu cầu đề (내용 및 과제 수행)", "Cấu trúc đoạn văn (글의 전개 구조)", "Từ vựng & Biểu hiện văn viết (어휘)", "Ngữ pháp & Chính tả Hangul (문법/맞춤법)"),
            _ => ("Inhalt & Aufgabenbewältigung", "Textaufbau & Kohärenz", "Wortschatz & Ausdruck", "Grammatik & Rechtschreibung")
        };

        var perCriterionMax = maxScale == 9.0 ? 9.0 : 25.0;
        var criteria = new List<RubricCriterionScore>
        {
            new(n1, Scale(c1Raw), perCriterionMax, count >= targetLen ? "Độ dài bài viết đạt chuẩn kỳ thi, ý triển khai đầy đủ." : $"Nên viết dài hơn (hiện tại {count}, mục tiêu khuyến nghị ≥ {targetLen}) để khai thác trọn ý."),
            new(n2, Scale(c2Raw), perCriterionMax, connectorHits >= 2 ? $"Dùng tốt {connectorHits} từ nối giúp đoạn văn logic và mạch lạc." : "Nên bổ sung thêm từ nối chuyển ý (ví dụ: " + string.Join(", ", connectors.Take(3)) + ")."),
            new(n3, Scale(c3Raw), perCriterionMax, lexicalDiversity >= 0.55 ? "Vốn từ phong phú, ít lặp từ." : "Thử thay các từ lặp lại bằng từ đồng nghĩa ở bậc cao hơn."),
            new(n4, Scale(c4Raw), perCriterionMax, sentences.Count >= 4 ? "Có sự kết hợp giữa câu đơn và câu ghép rõ ràng." : "Nên chia rõ mở đoạn – thân đoạn – kết đoạn với ít nhất 4–5 câu hoàn chỉnh.")
        };

        var overall = maxScale == 9.0
            ? Math.Round(criteria.Average(c => c.Score) * 2.0, MidpointRounding.AwayFromZero) / 2.0
            : Math.Round(criteria.Sum(c => c.Score), 1);

        var band = maxScale == 9.0
            ? $"IELTS Band {overall:0.0}"
            : overall >= 85 ? $"{request.ExamSystem} Xuất sắc ({overall:0.#}/100)"
            : overall >= 70 ? $"{request.ExamSystem} Đạt tốt ({overall:0.#}/100)"
            : $"{request.ExamSystem} Cần luyện thêm ({overall:0.#}/100)";

        var strengths = new List<string>
        {
            $"Bài viết bám sát chủ đề \"{request.PromptTitle}\" ({count} {(isCjk ? "ký tự" : "từ")}, {Math.Max(1, sentences.Count)} câu).",
            connectorHits > 0 ? $"Đã vận dụng từ nối học thuật để liên kết luận điểm ({connectorHits} cụm nối)." : "Bố cục ý rõ ràng, dễ hiểu với người chấm."
        };

        var improvements = new List<string>
        {
            count < targetLen ? $"Mở rộng thêm ví dụ thực tế để đạt tối thiểu {targetLen} {(isCjk ? "ký tự" : "từ")}." : "Giữ vững độ dài tốt; thử thêm 1 câu phản biện hoặc giải pháp để nâng điểm tư duy.",
            $"Luyện dùng thêm cấu trúc nâng cao của cấp {request.LevelTag} và kiểm tra kỹ chính tả/dấu câu."
        };

        var sample = GetUpgradedEssaySample(lang, request.LevelTag);
        var xp = Math.Clamp(25 + (count >= 60 ? 20 : 10), 25, 45);
        var streak = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, 0, 6, "EssayRubric");

        return new EssayRubricResponse(
            overall, maxScale, band, count, criteria, strengths, improvements, sample, xp, "DVocab Rubric Grader", streak);
    }

    public async Task<SmartVocabExtractResponse> ExtractVocabularyAsync(Guid userId, SmartVocabExtractRequest request)
    {
        var lang = (request.LanguageCode ?? "en").Trim().ToLowerInvariant();
        var raw = (request.RawText ?? "").Trim();
        var results = new List<ExtractedVocabWordDto>();

        if (string.Equals(request.Mode, "csv", StringComparison.OrdinalIgnoreCase))
        {
            var lines = raw.Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries);
            foreach (var line in lines.Take(80))
            {
                var sep = line.Contains('\t') ? '\t' : (line.Contains('|') ? '|' : ',');
                var parts = line.Split(sep).Select(p => p.Trim().Trim('"')).ToArray();
                if (parts.Length == 0 || string.IsNullOrWhiteSpace(parts[0])) continue;
                var word = parts[0];
                var meaning = parts.Length >= 2 && !string.IsNullOrWhiteSpace(parts[1]) ? parts[1] : "(Chưa có nghĩa)";
                var phonetic = parts.Length >= 3 ? parts[2] : "";
                results.Add(new ExtractedVocabWordDto(word, phonetic, meaning, "Custom", "word", false));
            }
        }
        else
        {
            // Extract candidate terms from pasted article/text and match against DVocab's 21k DB dictionary
            var tokens = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            if (lang == "zh")
            {
                // Extract 2-char and 1-char CJK sequences
                var cjkChunks = Regex.Matches(raw, @"[\u4e00-\u9fff]+");
                foreach (Match m in cjkChunks)
                {
                    var s = m.Value;
                    for (int i = 0; i < s.Length; i++)
                    {
                        if (i + 2 <= s.Length) tokens.Add(s.Substring(i, 2));
                        if (i + 3 <= s.Length) tokens.Add(s.Substring(i, 3));
                        tokens.Add(s.Substring(i, 1));
                    }
                }
            }
            else if (lang == "ko")
            {
                foreach (Match m in Regex.Matches(raw, @"[\uac00-\ud7a3]{2,}"))
                    tokens.Add(m.Value);
            }
            else
            {
                foreach (Match m in Regex.Matches(raw, @"[A-Za-zÀ-ÖØ-öø-ÿäöüßÄÖÜ]{3,}"))
                    tokens.Add(m.Value.ToLowerInvariant());
            }

            var candidateList = tokens.Take(220).ToList();
            if (candidateList.Count > 0)
            {
                var dbMatches = await _db.VocabularyItems
                    .AsNoTracking()
                    .Include(v => v.Deck)
                    .Where(v => v.Deck != null && v.Deck.LanguageCode == lang && candidateList.Contains(v.Word.ToLower()))
                    .Take(60)
                    .ToListAsync();

                var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                foreach (var item in dbMatches)
                {
                    if (!seen.Add(item.Word)) continue;
                    results.Add(new ExtractedVocabWordDto(
                        item.Word,
                        item.Phonetic,
                        item.MeaningVi,
                        item.LevelTag,
                        item.PartOfSpeech,
                        true));
                }

                // Also keep top unmatched non-trivial tokens (up to 10) so user sees them
                foreach (var tok in candidateList.Where(t => t.Length >= (lang == "zh" ? 2 : 5) && !seen.Contains(t)).Take(8))
                {
                    results.Add(new ExtractedVocabWordDto(tok, "", "Tự thêm nghĩa hoặc chỉnh sửa trong bộ từ", "Custom", "word", false));
                }
            }
        }

        Guid? createdDeckId = null;
        string? createdDeckTitle = null;

        if (request.CreateDeck && results.Count > 0)
        {
            var user = await _db.Users.FirstAsync(u => u.Id == userId);
            var title = string.IsNullOrWhiteSpace(request.DeckTitle)
                ? $"Bộ từ nhập nhanh ({lang.ToUpperInvariant()} · {DateTime.Now:dd/MM})"
                : request.DeckTitle.Trim();

            var deck = new VocabularyDeck
            {
                Title = title,
                Description = $"Tạo tự động từ Smart Import ({results.Count} từ vựng).",
                LanguageCode = lang,
                Category = "Import",
                LevelTag = "Custom",
                Visibility = DeckVisibility.Private,
                TagsCsv = "Import,Custom",
                AuthorName = user.DisplayName,
                AuthorId = userId,
                CoverColor = "#3b66f5"
            };

            int idx = 1;
            foreach (var w in results.Take(60))
            {
                deck.Items.Add(new VocabularyItem
                {
                    Word = w.Word,
                    Phonetic = w.Phonetic,
                    MeaningVi = w.MeaningVi,
                    PartOfSpeech = w.PartOfSpeech,
                    LevelTag = w.LevelTag,
                    OrderIndex = idx++
                });
            }

            _db.VocabularyDecks.Add(deck);
            await _db.SaveChangesAsync();
            createdDeckId = deck.Id;
            createdDeckTitle = deck.Title;
        }

        return new SmartVocabExtractResponse(
            results,
            results.Count(w => w.MatchedInDictionary),
            createdDeckId,
            createdDeckTitle);
    }

    public async Task<AnalyticsOverviewDto> GetAnalyticsOverviewAsync(Guid userId)
    {
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var startDate = today.AddDays(-111); // 16 weeks crisp GitHub-style grid

        var dailyLogs = await _db.DailyActivityLogs
            .AsNoTracking()
            .Where(l => l.UserId == userId && l.ActivityDate >= startDate)
            .ToListAsync();

        var logMap = dailyLogs.ToDictionary(l => l.ActivityDate, l => l);
        var heatmap = new List<HeatmapDayDto>();
        for (var d = startDate; d <= today; d = d.AddDays(1))
        {
            logMap.TryGetValue(d, out var log);
            var xp = log?.XpEarned ?? 0;
            var mins = log?.MinutesStudied ?? 0;
            var intensity = xp == 0 ? 0 : xp < 30 ? 1 : xp < 75 ? 2 : xp < 140 ? 3 : 4;
            heatmap.Add(new HeatmapDayDto(d.ToString("yyyy-MM-dd"), xp, mins, intensity));
        }

        var sessions = await _db.StudySessionLogs.AsNoTracking().Where(s => s.UserId == userId).ToListAsync();
        var exams = await _db.ExamAttempts.AsNoTracking().Include(a => a.Exam).Where(a => a.UserId == userId).ToListAsync();
        var progresses = await _db.UserWordProgresses.AsNoTracking().Include(p => p.VocabularyItem).ThenInclude(v => v!.Deck).Where(p => p.UserId == userId).ToListAsync();

        int listenSessions = sessions.Count(s => s.Mode == StudyModeType.Listening);
        int speakSessions = sessions.Count(s => s.Mode == StudyModeType.Speaking);
        int writeSessions = sessions.Count(s => s.Mode == StudyModeType.Writing);
        int readSessions = sessions.Count(s => s.Mode == StudyModeType.Reading) + exams.Count;

        var radar = new SkillRadarDto(
            Math.Clamp(38 + listenSessions * 10 + exams.Count * 5, 25, 100),
            Math.Clamp(34 + speakSessions * 12 + dailyLogs.Count * 3, 25, 100),
            Math.Clamp(42 + readSessions * 9 + progresses.Count, 25, 100),
            Math.Clamp(36 + writeSessions * 11 + exams.Count * 4, 25, 100));

        var certConfigs = new[]
        {
            ("en", "IELTS / Cambridge", new[] { "A1 (3.5)", "A2 (4.5)", "B1 (5.5)", "B2 (6.5)", "C1 (7.5)", "C2 (8.5+)" }),
            ("zh", "HSK Chuẩn Quốc tế", new[] { "HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6" }),
            ("ko", "TOPIK I & II", new[] { "TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6" }),
            ("de", "Goethe-Zertifikat", new[] { "Goethe A1", "Goethe A2", "Goethe B1", "Goethe B2", "Goethe C1", "Goethe C2" })
        };

        var estimates = new List<CertEstimateDto>();
        foreach (var (code, certName, tiers) in certConfigs)
        {
            var mastered = progresses.Count(p => p.VocabularyItem?.Deck?.LanguageCode == code && p.MasteryState == WordMasteryState.Mastered);
            var langExams = exams.Where(e => e.Exam?.LanguageCode == code).ToList();
            var avgExam = langExams.Count > 0 ? Math.Round(langExams.Average(e => e.ScorePercent), 1) : 0;
            var tierIdx = Math.Clamp((mastered / 15) + (avgExam >= 75 ? 1 : 0), 0, tiers.Length - 1);
            var readiness = Math.Clamp(22 + mastered * 4 + (int)(avgExam * 0.45), 15, 99);
            estimates.Add(new CertEstimateDto(code, certName, tiers[tierIdx], mastered, avgExam, readiness));
        }

        var todayLog = logMap.GetValueOrDefault(today);
        var todayXp = todayLog?.XpEarned ?? 0;
        var todayWords = todayLog?.WordsReviewed ?? 0;
        var passedExams = exams.Count(e => e.Passed);
        var masteredTotal = progresses.Count(p => p.MasteryState == WordMasteryState.Mastered);

        var quests = new List<QuestItemDto>
        {
            new("daily-xp", "Tích lũy 50 XP hôm nay", "Học thẻ, làm bài đọc hoặc thi thử để đạt mục tiêu ngày.", Math.Min(50, todayXp), 50, 25, 20, todayXp >= 50),
            new("daily-words", "Ôn tập 10 thẻ từ vựng", "Giữ trí nhớ sắc bén bằng Flashcard hoặc SRS SM-2.", Math.Min(10, todayWords), 10, 20, 15, todayWords >= 10),
            new("weekly-exam", "Vượt qua 1 đề thi quốc tế", "Hoàn thành tối thiểu 1 đề thi thử trong Phòng thi.", Math.Min(1, passedExams), 1, 50, 40, passedExams >= 1),
            new("weekly-master", "Thành thạo 5 từ vựng", "Đưa ít nhất 5 từ lên trạng thái Đã thuộc.", Math.Min(5, masteredTotal), 5, 35, 30, masteredTotal >= 5)
        };

        return new AnalyticsOverviewDto(
            heatmap,
            radar,
            estimates,
            quests,
            dailyLogs.Sum(l => l.MinutesStudied),
            sessions.Count,
            passedExams,
            masteredTotal);
    }

    public async Task<ClaimQuestResponse> ClaimQuestRewardAsync(Guid userId, ClaimQuestRequest request)
    {
        var user = await _db.Users.FirstAsync(u => u.Id == userId);
        var gems = Math.Clamp(request.RewardGems, 5, 100);
        var xp = Math.Clamp(request.RewardXp, 5, 100);

        user.Gems += gems;
        await _db.SaveChangesAsync();
        var streak = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, 0, 1, $"Quest:{request.QuestId}");

        return new ClaimQuestResponse(
            true,
            $"🎉 Nhận thưởng nhiệm vụ thành công: +{gems} Gems & +{xp} XP!",
            user.Gems,
            user.TotalXp,
            streak);
    }

    private static (string reply, string phonetic, string vi, string natural, string feedback, List<string> hints)
        BuildScenarioReply(string lang, string scenarioId, string userMsg, int turn)
    {
        return lang switch
        {
            "zh" => (
                turn % 2 == 0
                    ? "太好了！请问您需要大杯还是中杯？堂食还是打包？"
                    : "没问题，一共三十五块钱。您可以用微信或者支付宝付款，请稍等两分钟。",
                turn % 2 == 0
                    ? "Tài hǎo le! Qǐngwèn nín xūyào dàbēi háishi zhōngbēi? Tángshí háishi dǎbāo?"
                    : "Méi wèntí, yīgòng sānshíwǔ kuài qián. Nín kěyǐ yòng Wēixìn huòzhě Zhīfùbǎo fùkuǎn, qǐng shāoděng liǎng fēnzhōng.",
                turn % 2 == 0
                    ? "Tuyệt quá! Xin hỏi quý khách dùng cỡ lớn hay cỡ vừa? Dùng tại quán hay mang đi ạ?"
                    : "Không vấn đề gì, tổng cộng 35 tệ. Quý khách có thể thanh toán bằng WeChat hoặc Alipay, vui lòng chờ 2 phút nhé.",
                $"Tôi muốn nói tự nhiên hơn: \"请问，我要一杯少糖的热拿铁，打包带走。\" (Cho tôi 1 ly latte nóng ít đường mang đi).",
                "Phản xạ giao tiếp tiếng Trung rất tốt! Chú ý dùng lượng từ (一杯, 一张) và giữ thanh điệu rõ khi nói câu lịch sự với 请问 / 麻烦.",
                new List<string> { "我要中杯，少糖，打包带走。", "好的，我用支付宝付款。", "谢谢，请问洗手间在哪里？" }
            ),
            "ko" => (
                turn % 2 == 0
                    ? "네, 알겠습니다! 혹시 따뜻한 걸로 드릴까요, 아이스로 드릴까요?"
                    : "총 5,500원입니다. 카드로 결제하시겠어요? 영수증 필요하신가요?",
                turn % 2 == 0
                    ? "Ne, algesseumnida! Hoksi ttatteuthan geollo deurilkkayo, aiseuro deurilkkayo?"
                    : "Chong ocheon-obaek-won-imnida. Kadeuro gyeoljehasigesseoyo? Yeongsujeung piryohasingayo?",
                turn % 2 == 0
                    ? "Vâng, tôi hiểu rồi! Quý khách muốn dùng đồ nóng hay đá ạ?"
                    : "Tổng cộng 5.500 won ạ. Quý khách thanh toán bằng thẻ nhé? Có cần hóa đơn không ạ?",
                "Cách nói tự nhiên của người Seoul: \"아이스 아메리카노 한 잔 주세요. 여기서 마시고 갈게요.\"",
                "Câu trả lời rõ ý! Lưu ý dùng đuôi kính ngữ -요 / -습니다 và nhớ nối phụ âm cuối khi phát âm (알겠습니다 → 알겠씀니다).",
                new List<string> { "아이스로 한 잔 주세요.", "네, 카드로 결제할게요.", "영수증은 괜찮아요, 감사합니다!" }
            ),
            "de" => (
                turn % 2 == 0
                    ? "Sehr gerne! Möchten Sie dazu noch etwas essen oder ein Glas Wasser bestellen?"
                    : "Perfekt! Das macht zusammen 12,50 Euro. Zahlen Sie bar oder mit Karte?",
                turn % 2 == 0
                    ? "/zeːɐ̯ ˈɡɛʁnə! ˈmœçtən ziː daˈtsuː nɔx ˈɛtvas ˈɛsən ˈoːdɐ aɪ̯n ɡlaːs ˈvasɐ bəˈʃtɛlən?/"
                    : "/pɛʁˈfɛkt! das maxt tsuˈzamən tsvœlf ˈɔɪ̯ʁo ˈfʏnft͡sɪç. ˈtsaːlən ziː baːɐ̯ ˈoːdɐ mɪt ˈkaʁtə?/",
                turn % 2 == 0
                    ? "Rất sẵn lòng! Quý khách có muốn gọi thêm món ăn nhẹ hay một ly nước không ạ?"
                    : "Hoàn hảo! Tổng cộng hết 12,50 Euro. Quý khách thanh toán tiền mặt hay thẻ ạ?",
                "Diễn đạt lịch sự chuẩn Đức: \"Ich hätte gern einen Kaffee und ein Brötchen, bitte.\"",
                "Rất tốt! Trong tiếng Đức nhớ chia động từ đúng ngôi (ich möchte / ich hätte gern) và viết hoa tất cả danh từ (Kaffee, Karte, Rechnung).",
                new List<string> { "Ich hätte gern noch ein Glas Wasser, bitte.", "Ich zahle mit Karte, bitte.", "Vielen Dank, schönen Tag noch!" }
            ),
            _ => (
                turn % 2 == 0
                    ? $"That sounds great! Could you tell me a bit more about what you're looking for in {scenarioId.Replace('-', ' ')}?"
                    : "Absolutely, I can arrange that for you right away. Would you prefer to confirm the schedule for tomorrow morning or afternoon?",
                turn % 2 == 0
                    ? "/ðæt saʊndz ɡreɪt! kʊd juː tel miː ə bɪt mɔːr əˈbaʊt wɒt jʊər ˈlʊkɪŋ fɔːr?/"
                    : "/ˈæbsəluːtli, aɪ kæn əˈreɪndʒ ðæt fɔːr juː raɪt əˈweɪ./",
                turn % 2 == 0
                    ? "Nghe tuyệt đấy! Bạn có thể chia sẻ thêm một chút về điều bạn đang mong đợi không?"
                    : "Chắc chắn rồi, mình có thể sắp xếp ngay cho bạn. Bạn muốn chốt lịch vào sáng mai hay chiều mai?",
                "Cách nói tự nhiên hơn (B2–C1): \"I'd really appreciate it if we could go over the main details first.\"",
                "Bạn diễn đạt khá mạch lạc! Mẹo nâng band Speaking: thêm các cụm mở đầu tự nhiên như 'Actually...', 'To be honest...', 'I'd really appreciate...' và giữ rõ âm cuối (-s, -ed, -t).",
                new List<string> { "Tomorrow morning around 9 AM works best for me.", "Could you clarify the main requirements first?", "Thanks a lot, that sounds very reasonable!" }
            )
        };
    }

    private static string GetUpgradedEssaySample(string lang, string level) => lang switch
    {
        "zh" => "如今，随着人工智能和在线教育的快速发展，学习外语变得更加高效。一方面，学生可以随时随地通过手机练习听力和口语；另一方面，规律的复习计划仍然是取得高分的关键。因此，结合科技工具与每日坚持，才能真正提升语言能力。",
        "ko" => "오늘날 디지털 학습 도구의 발전으로 외국어를 공부하는 방법이 크게 변화하고 있습니다. 첫째, 학습자는 언제 어디서나 원어민의 발음을 듣고 따라 말할 수 있습니다. 그러나 무엇보다 중요한 것은 매일 꾸준히 복습하는 습관입니다. 따라서 체계적인 계획과 반복 학습을 병행한다면 목표 등급에 도달할 수 있습니다.",
        "de" => "Heutzutage spielt das digitale Sprachenlernen eine immer größere Rolle im Alltag. Einerseits ermöglichen moderne Apps ein flexibles Training von Wortschatz und Aussprache. Andererseits bleibt die regelmäßige Wiederholung entscheidend für nachhaltigen Erfolg. Zusammenfassend lässt sich sagen, dass Kontinuität und Praxis der beste Weg zum Sprachziel sind.",
        _ => $"In today's interconnected world, mastering a foreign language at the {level} level opens substantial academic and career opportunities. While digital tools make daily exposure more accessible than ever, consistent spaced repetition and active speaking practice remain indispensable. Therefore, learners who combine structured goals with daily engagement achieve the strongest long-term fluency."
    };
}
