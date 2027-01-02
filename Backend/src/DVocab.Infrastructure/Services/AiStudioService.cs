using System.Collections.Concurrent;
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

    private static readonly ConcurrentDictionary<string, List<TranslationSentenceDto>> TranslationPoolCache = new(StringComparer.OrdinalIgnoreCase);
    private static readonly ConcurrentDictionary<string, List<TranslationArticleDto>> TranslationArticleCache = new(StringComparer.OrdinalIgnoreCase);

    private static readonly Dictionary<string, string[]> TierOrderByLang = new(StringComparer.OrdinalIgnoreCase)
    {
        ["en"] = new[] { "A1", "A2", "B1", "B2", "C1", "C2", "IELTS Core", "TOEIC", "THPT QG", "Chuyên ngành", "Mở rộng" },
        ["zh"] = new[] { "HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6", "HSK 7-9", "Thương mại", "Khoa học", "Báo chí", "Thành ngữ" },
        ["ko"] = new[] { "TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6" },
        ["de"] = new[] { "A1", "A2", "B1", "B2", "C1", "C2" }
    };

    private static readonly Dictionary<string, string> TopicLabelMap = new(StringComparer.OrdinalIgnoreCase)
    {
        ["greetings"] = "Giao tiếp & Chào hỏi",
        ["personal-info"] = "Thông tin cá nhân",
        ["personal"] = "Thông tin Cá nhân & Giới thiệu",
        ["countries"] = "Quốc gia & Quốc tịch",
        ["daily"] = "Sinh hoạt Hằng ngày",
        ["weather"] = "Thời tiết & Mùa trong năm",
        ["clothes"] = "Trang phục & Thời trang",
        ["colors"] = "Màu sắc & Hình dáng",
        ["body"] = "Cơ thể & Sức khỏe",
        ["sports"] = "Thể thao & Vận động",
        ["animals"] = "Động vật & Tự nhiên",
        ["transport"] = "Phương tiện & Giao thông",
        ["family-people"] = "Gia đình & Con người",
        ["family"] = "Gia đình & Người thân",
        ["numbers-quantity"] = "Số đếm & Lượng từ",
        ["numbers"] = "Số đếm & Thời lượng",
        ["time-weather"] = "Thời gian & Thời tiết",
        ["food-drink"] = "Ẩm thực & Đồ uống",
        ["food"] = "Ẩm thực & Nhà hàng",
        ["home-living"] = "Nhà cửa & Đời sống",
        ["home"] = "Nhà ở & Sinh hoạt",
        ["shopping-money"] = "Mua sắm & Tài chính",
        ["shopping"] = "Mua sắm & Tiêu dùng",
        ["travel-transport"] = "Du lịch & Giao thông",
        ["travel"] = "Du lịch & Di chuyển",
        ["city"] = "Đô thị & Giao thông",
        ["school-study"] = "Học tập & Giáo dục",
        ["school-work"] = "Học tập & Công việc",
        ["education"] = "Giáo dục & Trường học",
        ["work-career"] = "Công việc & Công sở",
        ["work"] = "Công việc & Văn phòng",
        ["career"] = "Nghề nghiệp & Sự nghiệp",
        ["leadership"] = "Lãnh đạo & Quản trị",
        ["business"] = "Kinh doanh & Doanh nghiệp",
        ["economy"] = "Kinh tế & Thị trường",
        ["macro-econ"] = "Kinh tế Vĩ mô",
        ["finance-gov"] = "Tài chính & Chính sách",
        ["health-body"] = "Sức khỏe & Cơ thể",
        ["health"] = "Sức khỏe & Y tế",
        ["health-psych"] = "Sức khỏe & Tâm lý",
        ["hobbies-media"] = "Giải trí & Truyền thông",
        ["hobbies"] = "Sở thích & Giải trí",
        ["lifestyle"] = "Lối sống & Thường ngày",
        ["media"] = "Truyền thông & Báo chí",
        ["tech-media"] = "Công nghệ & Truyền thông",
        ["nature-env"] = "Thiên nhiên & Môi trường",
        ["nature"] = "Thiên nhiên & Địa lý",
        ["environment"] = "Môi trường & Khí hậu",
        ["ecology"] = "Sinh thái & Bền vững",
        ["tech-science"] = "Công nghệ & Khoa học",
        ["tech"] = "Công nghệ & Kỹ thuật",
        ["science"] = "Khoa học & Nghiên cứu",
        ["deep-sci"] = "Khoa học Chuyên sâu",
        ["frontier-tech"] = "Công nghệ Tiên phong",
        ["research"] = "Nghiên cứu Học thuật",
        ["society-law"] = "Xã hội & Pháp lý",
        ["society"] = "Xã hội & Cộng đồng",
        ["social"] = "Quan hệ Xã hội",
        ["politics"] = "Chính trị & Đối ngoại",
        ["law-pol"] = "Pháp luật & Chính trị",
        ["law-policy"] = "Luật pháp & Chính sách",
        ["business-economy"] = "Kinh doanh & Kinh tế",
        ["culture-art"] = "Văn hóa & Nghệ thuật",
        ["culture"] = "Văn hóa & Phong tục",
        ["arts"] = "Nghệ thuật & Sáng tạo",
        ["literature"] = "Văn học & Ngôn ngữ",
        ["philosophy"] = "Triết học & Tư duy",
        ["mind-ethics"] = "Tâm lý & Đạo đức",
        ["opinion"] = "Quan điểm & Tranh luận",
        ["argument"] = "Lập luận & Nghị luận",
        ["discourse"] = "Diễn ngôn & Học thuật",
        ["rhetoric"] = "Tu từ & Hùng biện",
        ["feelings-traits"] = "Cảm xúc & Tính cách",
        ["actions-verbs"] = "Động từ & Hành động",
        ["verbs"] = "Động từ Thông dụng",
        ["adjectives"] = "Tính từ & Miêu tả",
        ["pronouns"] = "Đại từ & Xưng hô",
        ["grammar-words"] = "Liên từ & Từ chức năng",
        ["core-extra"] = "Giao tiếp Cốt lõi",
        ["ielts-acad"] = "IELTS Học thuật",
        ["ielts-econ"] = "IELTS Kinh tế",
        ["ielts-edu"] = "IELTS Giáo dục",
        ["ielts-env"] = "IELTS Môi trường",
        ["ielts-soc"] = "IELTS Xã hội",
        ["ielts-tech"] = "IELTS Công nghệ",
        ["toeic-contract"] = "TOEIC Hợp đồng & Pháp lý",
        ["toeic-finance"] = "TOEIC Tài chính & Ngân hàng",
        ["toeic-hr"] = "TOEIC Nhân sự & Tuyển dụng",
        ["toeic-ops"] = "TOEIC Vận hành & Văn phòng",
        ["thpt-culture"] = "THPT QG Văn hóa",
        ["thpt-edu"] = "THPT QG Giáo dục",
        ["thpt-env"] = "THPT QG Môi trường",
        ["thpt-life"] = "THPT QG Đời sống",
        ["thpt-soc"] = "THPT QG Xã hội",
        ["thpt-tech"] = "THPT QG Công nghệ",
        ["spec-arts"] = "Chuyên ngành Nghệ thuật",
        ["spec-econ"] = "Chuyên ngành Kinh tế",
        ["spec-law"] = "Chuyên ngành Pháp lý",
        ["spec-med"] = "Chuyên ngành Y học",
        ["spec-sci"] = "Chuyên ngành Khoa học",
        ["spec-tech"] = "Chuyên ngành Kỹ thuật",
        ["ext-daily"] = "Đời sống Mở rộng",
        ["ext-media"] = "Báo chí & Truyền thông",
        ["ext-mind"] = "Tư duy & Tâm lý",
        ["ext-nature"] = "Tự nhiên & Khám phá",
        ["ext-travel"] = "Du lịch & Văn hóa",
        ["ext-work"] = "Sự nghiệp & Kinh doanh",
        ["zh-biz-fin"] = "Tài chính & Ngân hàng",
        ["zh-biz-mkt"] = "Marketing & Thương hiệu",
        ["zh-biz-office"] = "Công sở & Quản trị",
        ["zh-biz-trade"] = "Xuất nhập khẩu & Thương mại",
        ["zh-id-effort"] = "Thành ngữ Ý chí & Nỗ lực",
        ["zh-id-life"] = "Thành ngữ Đời sống",
        ["zh-id-nature"] = "Thành ngữ Thiên nhiên",
        ["zh-id-wisdom"] = "Thành ngữ Trí tuệ & Đối nhân",
        ["zh-news-econ"] = "Báo chí Kinh tế",
        ["zh-news-life"] = "Báo chí Đời sống",
        ["zh-news-soc"] = "Báo chí Xã hội",
        ["zh-news-world"] = "Thời sự Quốc tế",
        ["zh-spec-cult"] = "Chuyên ngành Văn hóa",
        ["zh-spec-law"] = "Chuyên ngành Pháp lý",
        ["zh-spec-med"] = "Chuyên ngành Y dược",
        ["zh-spec-tech"] = "Chuyên ngành Công nghệ"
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

    private static bool IsValidKey(string? key) =>
        !string.IsNullOrWhiteSpace(key) &&
        !key.StartsWith("YOUR_", StringComparison.OrdinalIgnoreCase) &&
        key.Trim().Length >= 12;

    private (string? provider, string? key) ResolveAiCredentials(string? customProvider, string? customKey)
    {
        if (IsValidKey(customKey))
        {
            var p = string.IsNullOrWhiteSpace(customProvider) ? "gemini" : customProvider.Trim().ToLowerInvariant();
            return (p, customKey!.Trim());
        }

        var gemini = _config["AI:GeminiApiKey"] ?? Environment.GetEnvironmentVariable("GEMINI_API_KEY");
        if (IsValidKey(gemini)) return ("gemini", gemini!.Trim());

        var groq = _config["AI:GroqApiKey"] ?? Environment.GetEnvironmentVariable("GROQ_API_KEY");
        if (IsValidKey(groq)) return ("groq", groq!.Trim());

        var openai = _config["OpenAI:ApiKey"] ?? Environment.GetEnvironmentVariable("OPENAI_API_KEY");
        if (IsValidKey(openai)) return ("openai", openai!.Trim());

        return (null, null);
    }

    public Task<AiProviderStatusDto> GetAiStatusAsync()
    {
        var hasGemini = IsValidKey(_config["AI:GeminiApiKey"] ?? Environment.GetEnvironmentVariable("GEMINI_API_KEY"));
        var hasGroq = IsValidKey(_config["AI:GroqApiKey"] ?? Environment.GetEnvironmentVariable("GROQ_API_KEY"));
        var hasOpenAi = IsValidKey(_config["OpenAI:ApiKey"] ?? Environment.GetEnvironmentVariable("OPENAI_API_KEY"));
        var active = hasGemini ? "Gemini AI" : hasGroq ? "Groq Llama 3" : hasOpenAi ? "OpenAI GPT-4o-mini" : "DVocab Smart Tutor (21k DB)";
        return Task.FromResult(new AiProviderStatusDto(hasGemini, hasGroq, hasOpenAi, active));
    }

    private async Task<(string? jsonText, string providerName)> TryCallRealLlmJsonAsync(
        string provider,
        string apiKey,
        string systemPrompt,
        List<AiChatTurnDto> history,
        string latestUserMessage)
    {
        var client = _httpFactory.CreateClient("OpenAI");
        client.DefaultRequestHeaders.Clear();

        if (provider == "gemini")
        {
            var model = _config["AI:GeminiModel"] ?? Environment.GetEnvironmentVariable("GEMINI_MODEL") ?? "gemini-2.0-flash";
            var contents = new List<object>();
            foreach (var h in history.TakeLast(10))
            {
                contents.Add(new
                {
                    role = string.Equals(h.Role, "user", StringComparison.OrdinalIgnoreCase) ? "user" : "model",
                    parts = new[] { new { text = h.Content } }
                });
            }
            contents.Add(new { role = "user", parts = new[] { new { text = latestUserMessage } } });

            var payload = new
            {
                system_instruction = new { parts = new[] { new { text = systemPrompt } } },
                contents,
                generationConfig = new
                {
                    responseMimeType = "application/json",
                    temperature = 0.7
                }
            };

            var url = $"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={Uri.EscapeDataString(apiKey)}";
            var res = await client.PostAsync(url, new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json"));
            if (!res.IsSuccessStatusCode) return (null, "Gemini");

            using var doc = JsonDocument.Parse(await res.Content.ReadAsStringAsync());
            var text = doc.RootElement
                .GetProperty("candidates")[0]
                .GetProperty("content")
                .GetProperty("parts")[0]
                .GetProperty("text")
                .GetString();
            return (text, $"Gemini ({model})");
        }

        // OpenAI or Groq (OpenAI-compatible Chat Completions API)
        var isGroq = provider == "groq";
        var endpoint = isGroq
            ? "https://api.groq.com/openai/v1/chat/completions"
            : (_config["OpenAI:BaseUrl"] ?? "https://api.openai.com/v1/chat/completions");
        var chatModel = isGroq
            ? (_config["AI:GroqModel"] ?? "llama-3.3-70b-versatile")
            : (_config["OpenAI:Model"] ?? "gpt-4o-mini");

        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);
        var msgs = new List<object> { new { role = "system", content = systemPrompt } };
        foreach (var h in history.TakeLast(10))
        {
            msgs.Add(new
            {
                role = string.Equals(h.Role, "user", StringComparison.OrdinalIgnoreCase) ? "user" : "assistant",
                content = h.Content
            });
        }
        msgs.Add(new { role = "user", content = latestUserMessage });

        var reqBody = new
        {
            model = chatModel,
            response_format = new { type = "json_object" },
            temperature = 0.7,
            messages = msgs
        };

        var httpRes = await client.PostAsync(endpoint, new StringContent(JsonSerializer.Serialize(reqBody), Encoding.UTF8, "application/json"));
        if (!httpRes.IsSuccessStatusCode) return (null, isGroq ? "Groq" : "OpenAI");

        using var parsed = JsonDocument.Parse(await httpRes.Content.ReadAsStringAsync());
        var outText = parsed.RootElement.GetProperty("choices")[0].GetProperty("message").GetProperty("content").GetString();
        return (outText, isGroq ? $"Groq ({chatModel})" : $"OpenAI ({chatModel})");
    }

    public async Task<AiChatResponse> ChatWithTutorAsync(Guid userId, AiChatRequest request)
    {
        var lang = (request.LanguageCode ?? "en").Trim().ToLowerInvariant();
        var msg = (request.Message ?? "").Trim();
        var history = request.History ?? new List<AiChatTurnDto>();
        var (provider, apiKey) = ResolveAiCredentials(request.CustomProvider, request.CustomApiKey);

        var langFullName = lang switch
        {
            "zh" => "Mandarin Chinese (Simplified Hanzi + Pinyin)",
            "ko" => "Korean (Hangul + Romanization)",
            "de" => "German (Deutsch + IPA)",
            _ => "English (natural US/UK + IPA)"
        };

        if (provider != null && apiKey != null && msg.Length > 0)
        {
            try
            {
                var modeInstruction = request.Mode == "roleplay"
                    ? $"Stay strictly in character for the roleplay scenario '{request.ScenarioTitle ?? "Everyday Conversation"}' (level {request.LevelTag ?? "B1"})."
                    : "Act as DVocab AI Language Tutor & friendly conversation partner. If the learner writes in Vietnamese asking about vocabulary, grammar, translation, or exam tips, answer clearly and helpfully while providing natural examples in the target language. If they chat in the target language, reply naturally and keep the conversation going!";

                var systemPrompt =
                    $"You are an expert, encouraging {langFullName} tutor for Vietnamese learners on DVocab. {modeInstruction} " +
                    "Return ONLY a valid JSON object with exact keys: " +
                    "replyTarget (string: natural response or example in the target language), " +
                    "replyPhonetic (string: Pinyin/Romanization/IPA for replyTarget, empty string if long English paragraph), " +
                    "replyVi (string: clear Vietnamese translation or detailed tutor explanation in Vietnamese), " +
                    "correctionVi (string: gentle correction or natural phrasing upgrade in Vietnamese if user wrote in target language, otherwise a quick learning tip), " +
                    "suggestedReplies (array of 3 short natural next replies in target language), " +
                    "fluencyScore (integer 60-100).";

                var (rawJson, providerLabel) = await TryCallRealLlmJsonAsync(provider, apiKey, systemPrompt, history, msg);
                if (!string.IsNullOrWhiteSpace(rawJson))
                {
                    var cleaned = rawJson.Trim();
                    if (cleaned.StartsWith("```"))
                    {
                        var firstBrace = cleaned.IndexOf('{');
                        var lastBrace = cleaned.LastIndexOf('}');
                        if (firstBrace >= 0 && lastBrace > firstBrace)
                            cleaned = cleaned[firstBrace..(lastBrace + 1)];
                    }

                    using var doc = JsonDocument.Parse(cleaned);
                    var r = doc.RootElement;
                    var replyTarget = r.TryGetProperty("replyTarget", out var rt) ? rt.GetString() ?? "" : "";
                    var replyPhonetic = r.TryGetProperty("replyPhonetic", out var rp) ? rp.GetString() ?? "" : "";
                    var replyVi = r.TryGetProperty("replyVi", out var rv) ? rv.GetString() ?? "" : "";
                    var corr = r.TryGetProperty("correctionVi", out var cv) ? cv.GetString() ?? "" : "";
                    var score = r.TryGetProperty("fluencyScore", out var sc) && sc.ValueKind == JsonValueKind.Number
                        ? Math.Clamp(sc.GetInt32(), 55, 100) : 88;
                    var hints = r.TryGetProperty("suggestedReplies", out var arr) && arr.ValueKind == JsonValueKind.Array
                        ? arr.EnumerateArray().Select(x => x.GetString() ?? "").Where(x => !string.IsNullOrWhiteSpace(x)).Take(3).ToList()
                        : new List<string>();

                    var streakLive = await _streak.AwardXpAndUpdateStreakAsync(userId, 12, 1, 2, "AiChat");
                    return new AiChatResponse(replyTarget, replyPhonetic, replyVi, corr, hints, score, 12, providerLabel, true, streakLive);
                }
            }
            catch
            {
                // Fall through cleanly to built-in 21k-dictionary smart tutor
            }
        }

        // Built-in Smart Tutor powered by DVocab's 21,321-word DB + topic intelligence
        var local = await BuildSmartLocalTutorReplyAsync(lang, request.Mode, request.ScenarioTitle, msg, history.Count);
        var streakLocal = await _streak.AwardXpAndUpdateStreakAsync(userId, 10, 1, 1, "AiChat");
        return local with { Streak = streakLocal };
    }

    private async Task<AiChatResponse> BuildSmartLocalTutorReplyAsync(
        string lang,
        string mode,
        string? scenarioTitle,
        string msg,
        int turnCount)
    {
        var lower = msg.ToLowerInvariant();

        // 1. Live Dictionary Lookup against DVocab's 21,321-word database!
        var lookupMatch = Regex.Match(msg, @"(?:tra từ|tra tu|nghĩa của|meaning of|what does|từ|dịch|tra|word)\s+[""'“”]?([^\s""'“”?!,.:;]{1,32})", RegexOptions.IgnoreCase);
        var candidateWord = lookupMatch.Success
            ? lookupMatch.Groups[1].Value.Trim()
            : (!msg.Contains(' ') && msg.Length is >= 1 and <= 24 ? msg.Trim() : null);

        if (!string.IsNullOrWhiteSpace(candidateWord))
        {
            var cw = candidateWord.Trim();
            var langDeckIds = await _db.VocabularyDecks
                .AsNoTracking()
                .Where(d => d.LanguageCode == lang)
                .Select(d => d.Id)
                .ToListAsync();

            var found = await _db.VocabularyItems
                .AsNoTracking()
                .Where(v => v.Word == cw)
                .Select(v => new
                {
                    v.Word, v.Phonetic, v.MeaningVi, v.LevelTag, v.PartOfSpeech, v.HanVietOrRoot, v.ExamplesJson
                })
                .FirstOrDefaultAsync();

            if (found == null && langDeckIds.Count > 0)
            {
                found = await _db.VocabularyItems
                    .AsNoTracking()
                    .Where(v => langDeckIds.Contains(v.DeckId) && v.Word.StartsWith(cw))
                    .Select(v => new
                    {
                        v.Word, v.Phonetic, v.MeaningVi, v.LevelTag, v.PartOfSpeech, v.HanVietOrRoot, v.ExamplesJson
                    })
                    .FirstOrDefaultAsync();
            }

            if (found != null)
            {
                string? exampleSent = null;
                string? exampleVi = null;
                if (!string.IsNullOrWhiteSpace(found.ExamplesJson) && found.ExamplesJson != "[]")
                {
                    try
                    {
                        using var doc = JsonDocument.Parse(found.ExamplesJson);
                        if (doc.RootElement.ValueKind == JsonValueKind.Array && doc.RootElement.GetArrayLength() > 0)
                        {
                            var e0 = doc.RootElement[0];
                            if (e0.TryGetProperty("sentence", out var s)) exampleSent = s.GetString();
                            if (e0.TryGetProperty("translationVi", out var tv)) exampleVi = tv.GetString();
                        }
                    }
                    catch { }
                }

                var hv = string.IsNullOrWhiteSpace(found.HanVietOrRoot) ? "" : $" · Hán-Việt/Gốc: {found.HanVietOrRoot}";
                var replyTarget = exampleSent ?? found.Word;
                var replyVi = $"📖 Tra cứu từ điển DVocab: **{found.Word}** ({found.LevelTag} · {found.PartOfSpeech}{hv}) = **{found.MeaningVi}**." +
                              (exampleVi != null ? $"\nVí dụ: {exampleVi}" : "");
                var tip = "Bạn có thể thử đặt 1 câu mới với từ này để mình nhận xét hoặc bấm nút Nghe để luyện phát âm nhé!";
                var hints = lang switch
                {
                    "zh" => new List<string> { $"请用“{found.Word}”造一个句子。", "这个词的近义词是什么？", "我们继续自由对话吧！" },
                    "ko" => new List<string> { $"'{found.Word}'로 예문을 하나 더 만들어 주세요.", "비슷한 뜻의 단어도 알려주세요.", "자유롭게 대화 연습해요!" },
                    "de" => new List<string> { $"Gib mir noch ein Beispiel mit '{found.Word}'.", "Welchen Artikel hat dieses Wort?", "Lass uns weiter auf Deutsch sprechen!" },
                    _ => new List<string> { $"Give me another example with '{found.Word}'.", "Let's practice a short dialogue using this word!", "How can I use this naturally in IELTS?" }
                };
                return new AiChatResponse(replyTarget, found.Phonetic, replyVi, tip, hints, 90, 10, "DVocab Smart Tutor (21k DB)", false, null);
            }
        }

        // 2. Roleplay scenario fallback when in roleplay mode
        if (mode == "roleplay")
        {
            var (reply, phonetic, vi, natural, fb, hints) = BuildScenarioReply(lang, scenarioTitle ?? "conversation", msg, turnCount);
            return new AiChatResponse(reply, phonetic, vi, $"{fb} {natural}", hints, 84, 10, "DVocab Scenario Coach", false, null);
        }

        // 3. Topic-aware Free Tutor Conversation across EN / ZH / KO / DE
        bool isGreeting = Regex.IsMatch(lower, @"\b(hi|hello|hey|chào|xin chào|hallo|guten|你好|안녕)\b");
        bool isExamAsk = Regex.IsMatch(lower, @"(ielts|hsk|topik|goethe|thi|đề|band|ngữ pháp|grammar|lộ trình)");
        bool isHobbyOrWork = Regex.IsMatch(lower, @"(hobby|work|job|study|food|travel|music|movie|học|làm việc|du lịch|sở thích|工作|学习|喜欢|공부|취미|arbeit|lernen)");

        if (isExamAsk)
        {
            return lang switch
            {
                "zh" => new AiChatResponse(
                    "准备HSK考试最重要的是每天背20个高频词，并坚持练真题！你目前想考HSK几级呢？",
                    "Zhǔnbèi HSK kǎoshì zuì zhòngyào de shì měitiān bèi èrshí gè gāopíncí, bìng jiānchí liàn zhēntí! Nǐ mùqián xiǎng kǎo HSK jǐ jí ne?",
                    "Bí quyết ôn thi HSK hiệu quả nhất là thuộc 20 từ tần suất cao mỗi ngày, luyện viết bút thuận và làm đề chuẩn trong Phòng thi. Hiện bạn đang hướng tới HSK mấy?",
                    "Mẹo: Gắn Gemini API Key (miễn phí tại aistudio.google.com) trong nút 'Kết nối AI thật' góc trên để AI giải đề & trò chuyện không giới hạn mọi chủ đề!",
                    new List<string> { "我想准备HSK 4级，怎么提高阅读？", "请帮我检查这个句子的语法。", "我们用中文聊聊日常生活吧！" },
                    86, 10, "DVocab Smart Tutor (21k DB)", false, null),
                "ko" => new AiChatResponse(
                    "TOPIK 고득점을 받으려면 매일 어휘 복습과 기출문제 풀이가 필수예요! 목표 등급이 몇 급인가요?",
                    "TOPIK godeukjeomeul badeuryeomyeon maeil eohwi bokseupgwa gichulmunje puriga pilsuyeyo! Mokpyo deunggeubi myeot geubingayo?",
                    "Để đạt điểm cao TOPIK, cần ôn từ vựng Hán-Hàn hằng ngày kết hợp làm đề chuẩn và luyện viết văn phong -다. Mục tiêu của bạn là TOPIK mấy?",
                    "Mẹo: Kết nối Gemini API Key miễn phí để AI sửa chi tiết từng câu viết TOPIK 53–54 và hội thoại tự do theo mọi chủ đề!",
                    new List<string> { "TOPIK 3급을 준비하고 있어요.", "오늘 배운 문법으로 문장을 만들어 볼게요.", "한국 일상 회화를 연습하고 싶어요!" },
                    86, 10, "DVocab Smart Tutor (21k DB)", false, null),
                "de" => new AiChatResponse(
                    "Für die Goethe-Prüfung solltest du jeden Tag Artikel (der/die/das), Nebensätze und Hörverstehen üben. Welches Niveau planst du?",
                    "/fyːɐ̯ diː ˈɡøːtə-ˈpʁyːfʊŋ ˈzɔltəst duː ˈjeːdn̩ taːk aʁˈtiːkl̩ ˈyːbn̩. ˈvɛlçəs niˈvoː plaːnst duː?/",
                    "Để thi tốt chứng chỉ Goethe, hãy luyện giống danh từ der/die/das, mệnh đề phụ (weil/dass) và nghe hiểu mỗi ngày. Bạn đang ôn cấp độ nào?",
                    "Mẹo: Gắn Gemini API Key miễn phí ở nút 'Kết nối AI thật' để trò chuyện tiếng Đức tự do và sửa lỗi chia cách (Nominativ/Akkusativ/Dativ) theo ngữ cảnh!",
                    new List<string> { "Ich bereite mich auf Goethe B1 vor.", "Kannst du meinen deutschen Satz korrigieren?", "Lass uns über Alltag in Deutschland sprechen!" },
                    86, 10, "DVocab Smart Tutor (21k DB)", false, null),
                _ => new AiChatResponse(
                    "To boost your IELTS / CEFR band quickly, combine daily SRS flashcards with timed mock tests and 5 minutes of speaking practice. What target band are you aiming for?",
                    "/tuː buːst jɔːr ˈaɪ.elts bænd ˈkwɪkli, kəmˈbaɪn ˈdeɪli flæʃkɑːrdz wɪð ˈspiːkɪŋ ˈpræktɪs./",
                    "Để tăng band IELTS / CEFR nhanh, hãy kết hợp ôn SRS mỗi ngày, làm đề thi thử và luyện nói 5 phút. Bạn đang đặt mục tiêu band mấy?",
                    "Mẹo: Bạn có thể gắn Gemini API Key (miễn phí) tại nút 'Kết nối AI thật' góc trên để mở khóa trò chuyện AI không giới hạn giống ChatGPT/Gemini!",
                    new List<string> { "I'm aiming for IELTS 7.0 in 3 months.", "Can you correct my sentence for me?", "Let's practice IELTS Speaking Part 2!" },
                    88, 10, "DVocab Smart Tutor (21k DB)", false, null)
            };
        }

        if (isGreeting || isHobbyOrWork || turnCount == 0)
        {
            return lang switch
            {
                "zh" => new AiChatResponse(
                    isHobbyOrWork ? "听起来很有意思！你平时周末喜欢做什么放松呢？" : "你好！很高兴和你用中文聊天。你今天过得怎么样？想聊什么话题？",
                    isHobbyOrWork ? "Tīng qǐlái hěn yǒuyìsi! Nǐ píngshí zhōumò xǐhuan zuò shénme fàngsōng ne?" : "Nǐ hǎo! Hěn gāoxìng hé nǐ yòng Zhōngwén liáotiān. Nǐ jīntiān guò de zěnmeyàng?",
                    isHobbyOrWork ? "Nghe thú vị quá! Cuối tuần bạn thường thích làm gì để thư giãn?" : "Xin chào! Rất vui được trò chuyện tiếng Trung cùng bạn. Hôm nay bạn thế nào và muốn nói về chủ đề gì?",
                    "Thử trả lời bằng một câu tiếng Trung ngắn (hoặc gõ 'tra từ [chữ Hán]' để tra nhanh kho 5.000+ từ HSK)!",
                    new List<string> { "我今天很好，正在练习汉语口语！", "我周末喜欢看电影和喝咖啡。", "tra từ 坚持" },
                    85, 10, "DVocab Smart Tutor (21k DB)", false, null),
                "ko" => new AiChatResponse(
                    isHobbyOrWork ? "정말 멋지네요! 주말에는 보통 어떤 취미 활동을 즐기세요?" : "안녕하세요! 만나서 반가워요. 오늘 하루는 어땠어요? 어떤 주제로 이야기해 볼까요?",
                    isHobbyOrWork ? "Jeongmal meotjineyo! Jumareneun botong eotteon chwimi hwaldong-eul jeulgiseyo?" : "Annyeonghaseyo! Mannaseo bangawoyo. Oneul haruneun eottaesseoyo?",
                    isHobbyOrWork ? "Thật tuyệt vời! Cuối tuần bạn thường thích hoạt động sở thích nào?" : "Xin chào! Rất vui được gặp bạn. Hôm nay của bạn thế nào? Mình nói về chủ đề gì nhé?",
                    "Hãy thử trả lời bằng tiếng Hàn kèm đuôi lịch sự -아/어요 (hoặc gõ 'tra từ [từ Hàn]' để tra từ điển TOPIK)!",
                    new List<string> { "오늘 기분이 좋아요! 한국어 연습 중이에요.", "주말에 음악 듣고 카페 가는 걸 좋아해요.", "tra từ 노력" },
                    85, 10, "DVocab Smart Tutor (21k DB)", false, null),
                "de" => new AiChatResponse(
                    isHobbyOrWork ? "Das klingt spannend! Was machst du am Wochenende am liebsten?" : "Hallo! Schön, mit dir auf Deutsch zu sprechen. Wie geht es dir heute und worüber möchtest du reden?",
                    isHobbyOrWork ? "/das klɪŋt ˈʃpanənt! vas maxst duː am ˈvɔxn̩ˌɛndə am ˈliːpstn̩?/" : "/ˈhalo! ʃøːn, mɪt diːɐ̯ aʊ̯f dɔɪ̯tʃ tsuː ˈʃpʁɛçn̩. viː ɡeːt ɛs diːɐ̯ ˈhɔɪ̯tə?/",
                    isHobbyOrWork ? "Nghe hấp dẫn quá! Cuối tuần bạn thích làm gì nhất?" : "Xin chào! Rất vui được trò chuyện tiếng Đức cùng bạn. Hôm nay bạn khỏe không và muốn nói về chủ đề gì?",
                    "Mẹo: Nhớ giữ động từ chia ở vị trí số 2 (V2) và viết hoa danh từ trong câu trả lời tiếng Đức nhé!",
                    new List<string> { "Mir geht es gut! Ich lerne jeden Tag Deutsch.", "Am Wochenende lese ich gern und treffe Freunde.", "tra từ Erfahrung" },
                    85, 10, "DVocab Smart Tutor (21k DB)", false, null),
                _ => new AiChatResponse(
                    isHobbyOrWork ? "That sounds really interesting! What do you enjoy most about it in your free time?" : "Hey there! Great to chat with you today. How is your day going, and what topic would you like to practice?",
                    isHobbyOrWork ? "/ðæt saʊndz ˈrɪəli ˈɪntrəstɪŋ! wɒt duː juː ɪnˈdʒɔɪ moʊst əˈbaʊt ɪt?/" : "/heɪ ðeər! ɡreɪt tuː tʃæt wɪð juː təˈdeɪ. haʊ ɪz jɔːr deɪ ˈɡoʊɪŋ?/",
                    isHobbyOrWork ? "Nghe thật sự thú vị! Bạn thích điều gì nhất về điều đó trong thời gian rảnh?" : "Chào bạn! Rất vui được trò chuyện hôm nay. Ngày của bạn thế nào và bạn muốn luyện chủ đề gì?",
                    "Mẹo: Bạn có thể chat tự do, gõ 'tra từ [từ tiếng Anh]' để tra từ điển, hoặc bấm 'Kết nối AI thật' (Gemini miễn phí) để trò chuyện tự do thông minh 100%!",
                    new List<string> { "My day is going great! I'm practicing English speaking.", "I love traveling and learning about different cultures.", "tra từ resilient" },
                    86, 10, "DVocab Smart Tutor (21k DB)", false, null)
            };
        }

        // General conversational follow-up
        return lang switch
        {
            "zh" => new AiChatResponse(
                "我明白了！你说得很清楚。你能再举一个生活中的具体例子吗？",
                "Wǒ míngbai le! Nǐ shuō de hěn qīngchu. Nǐ néng zài jǔ yīgè shēnghuó zhōng de jùtǐ lìzi ma?",
                "Mình hiểu rồi! Bạn diễn đạt khá rõ ràng. Bạn có thể kể thêm một ví dụ cụ thể trong đời sống không?",
                "Gợi ý: Để AI hiểu sâu và đối đáp mọi câu hỏi phức tạp như ChatGPT/Gemini, bấm nút 'Kết nối AI thật' ở góc trên để dán Gemini API Key miễn phí nhé!",
                new List<string> { "好的，比如我每天晚上会复习二十分钟。", "你可以教我更地道的表达吗？", "我们换一个旅游的话题吧！" },
                83, 10, "DVocab Smart Tutor (21k DB)", false, null),
            "ko" => new AiChatResponse(
                "그렇군요! 아주 잘 설명해 주셨어요. 조금 더 자세히 이야기해 주실 수 있나요?",
                "Geureokunyo! Aju jal seolmyeonghae jusyeosseoyo. Jogeum deo jasehi iyagihae jusil su innayo?",
                "Ra là vậy! Bạn giải thích rất tốt. Bạn có thể chia sẻ chi tiết thêm một chút không?",
                "Gợi ý: Bấm nút 'Kết nối AI thật' ở góc trên để dán Gemini API Key miễn phí và trò chuyện tiếng Hàn tự do không giới hạn!",
                new List<string> { "네, 예를 들어 매일 단어를 15개씩 외워요.", "더 자연스러운 한국어 표현을 알려주세요.", "한국 음식에 대해 이야기해 볼까요?" },
                83, 10, "DVocab Smart Tutor (21k DB)", false, null),
            "de" => new AiChatResponse(
                "Verstanden! Das hast du gut ausgedrückt. Kannst du noch ein konkretes Beispiel nennen?",
                "/fɛɐ̯ˈʃtandn̩! das hast duː ɡuːt ˈaʊ̯sɡəˌdʁʏkt. kanst duː nɔx aɪ̯n kɔŋˈkʁeːtəs ˈbaɪ̯ʃpiːl ˈnɛnən?/",
                "Đã hiểu! Bạn diễn đạt tốt lắm. Bạn có thể nêu thêm một ví dụ cụ thể không?",
                "Gợi ý: Bấm 'Kết nối AI thật' để dán Gemini API Key miễn phí và đối đáp tiếng Đức tự do 100%!",
                new List<string> { "Zum Beispiel übe ich jeden Abend zwanzig Minuten.", "Wie sagt man das noch natürlicher auf Deutsch?", "Lass uns über Reisen in Europa sprechen!" },
                83, 10, "DVocab Smart Tutor (21k DB)", false, null),
            _ => new AiChatResponse(
                "Got it! You expressed that clearly. Could you expand a little more or share a personal example?",
                "/ɡɒt ɪt! juː ɪkˈsprest ðæt ˈklɪərli. kʊd juː ɪkˈspænd ə ˈlɪtl mɔːr?/",
                "Mình hiểu ý bạn rồi! Bạn diễn đạt khá rõ. Bạn có thể mở rộng thêm một chút hoặc chia sẻ ví dụ thực tế không?",
                "Gợi ý: Bấm nút 'Kết nối AI thật' ở góc trên để dán Gemini API Key miễn phí (từ aistudio.google.com) — AI sẽ trả lời sâu mọi câu hỏi và nhớ toàn bộ cuộc trò chuyện!",
                new List<string> { "Sure! For example, I practice speaking for 15 minutes every evening.", "Could you suggest a more natural C1 way to say that?", "Let's switch to a job interview topic!" },
                84, 10, "DVocab Smart Tutor (21k DB)", false, null)
        };
    }

    public async Task<RoleplayTurnResponse> ReplyRoleplayAsync(Guid userId, RoleplayTurnRequest request)
    {
        var lang = (request.LanguageCode ?? "en").Trim().ToLowerInvariant();
        var userMsg = (request.UserMessage ?? "").Trim();
        var (provider, apiKey) = ResolveAiCredentials(null, null);

        // Attempt live LLM coach (Gemini / Groq / OpenAI) if configured
        if (provider != null && apiKey != null && userMsg.Length > 0)
        {
            try
            {
                var sysPrompt = $"You are a warm native {lang.ToUpperInvariant()} conversation partner & tutor in scenario '{request.ScenarioTitle}' (level {request.LevelTag}). " +
                    "Respond ONLY in JSON with keys: aiReplyTarget (in target language), aiReplyPhonetic (IPA/Pinyin/Romanization), aiReplyVi (Vietnamese translation), " +
                    "naturalSuggestion (more natural native phrasing of the user's message), feedbackVi (concise Vietnamese feedback on grammar/vocab), fluencyScore (0-100 integer), suggestedNextReplies (array of 3 short reply hints in target language).";

                var (content, providerLabel) = await TryCallRealLlmJsonAsync(provider, apiKey, sysPrompt, new List<AiChatTurnDto>(), userMsg);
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
                        providerLabel,
                        streak);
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

    public async Task<GradeTranslationResponse> GradeTranslationAsync(Guid userId, GradeTranslationRequest request)
    {
        var lang = (request.LanguageCode ?? "en").Trim().ToLowerInvariant();
        var userText = (request.UserTranslation ?? string.Empty).Trim();
        var refText = (request.ReferenceText ?? string.Empty).Trim();

        if (string.IsNullOrWhiteSpace(userText))
        {
            return new GradeTranslationResponse(
                0,
                "Chưa có bài dịch",
                "Bạn hãy nhập câu dịch trước khi chấm điểm nhé.",
                request.GrammarHint ?? "Gợi ý: đọc kỹ chủ ngữ, động từ chính và thì của câu.",
                refText,
                new List<string>(),
                new List<string>(),
                0,
                null);
        }

        var refs = new List<string> { refText };
        if (request.AlternativeReferences is { Count: > 0 })
            refs.AddRange(request.AlternativeReferences.Where(r => !string.IsNullOrWhiteSpace(r)));

        bool isCjkTarget = request.Direction == "vi_to_target" && lang == "zh";

        int bestScore = 0;
        var bestMatched = new List<string>();
        var bestMissing = new List<string>();
        string bestRef = refText;

        foreach (var candRef in refs)
        {
            var (sc, matched, missing) = ScoreTranslationPair(userText, candRef, isCjkTarget);
            if (sc > bestScore)
            {
                bestScore = sc;
                bestMatched = matched;
                bestMissing = missing;
                bestRef = candRef;
            }
        }

        string verdict;
        string feedbackVi;
        if (bestScore >= 90)
        {
            verdict = "Đúng nghĩa · Tự nhiên";
            feedbackVi = "Tuyệt vời! Câu dịch của bạn rất sát nghĩa, đúng cấu trúc và tự nhiên như người bản xứ.";
        }
        else if (bestScore >= 72)
        {
            verdict = "Đúng ý chính · Cần chỉnh nhỏ";
            feedbackVi = bestMissing.Count > 0
                ? $"Bạn đã nắm rất tốt ý chính! Lưu ý bổ sung hoặc điều chỉnh các thành phần: {string.Join(", ", bestMissing.Take(4))} để câu tự nhiên hơn."
                : "Bạn đã truyền đạt đúng ý chính! Hãy so sánh với câu bản xứ mẫu bên dưới để tối ưu cách diễn đạt.";
        }
        else if (bestScore >= 45)
        {
            verdict = "Đúng một phần";
            feedbackVi = bestMissing.Count > 0
                ? $"Đã đúng một số từ khóa nhưng còn thiếu ý quan trọng ({string.Join(", ", bestMissing.Take(5))}). Hãy xem cấu trúc gợi ý và thử dịch lại."
                : "Câu dịch mới đạt một phần ý nghĩa. Hãy chú ý trật tự từ và thì động từ rồi thử lại.";
        }
        else
        {
            verdict = "Cần dịch lại";
            feedbackVi = "Câu dịch hiện chưa khớp với nghĩa gốc. Hãy tham khảo bản dịch chuẩn và ghi chú ngữ pháp rồi gõ lại để nhớ sâu hơn.";
        }

        var langTip = !string.IsNullOrWhiteSpace(request.GrammarHint)
            ? request.GrammarHint!
            : lang switch
            {
                "zh" => "Mẹo dịch tiếng Trung: Trật tự chuẩn thường là Chủ ngữ + Thời gian + Địa điểm + Động từ + Tân ngữ.",
                "ko" => "Mẹo dịch tiếng Hàn: Động từ luôn đứng cuối câu; nhớ dùng tiểu từ chủ ngữ/tân ngữ (-은/는, -이/가, -을/를) và đuôi kính ngữ (-아요/어요).",
                "de" => "Mẹo dịch tiếng Đức: Động từ chia luôn đứng vị trí số 2 trong mệnh đề chính; viết hoa tất cả danh từ và chú ý giống/cách (Nominativ/Akkusativ/Dativ).",
                _ => "Mẹo dịch tiếng Anh: Chú ý thì động từ, mạo từ (a/an/the), giới từ đi kèm và trật tự Tính từ đứng trước Danh từ."
            };

        int xp = bestScore >= 70 ? 15 : bestScore >= 45 ? 8 : 3;
        var streak = await _streak.AwardXpAndUpdateStreakAsync(userId, xp, 1, 1, "Translation");

        return new GradeTranslationResponse(
            bestScore,
            verdict,
            feedbackVi,
            langTip,
            bestRef,
            bestMatched,
            bestMissing,
            xp,
            streak);
    }

    public async Task<List<TranslationTierDto>> GetTranslationTiersAsync(string languageCode)
    {
        var lang = (languageCode ?? "en").Trim().ToLowerInvariant();
        var officialDecks = await _db.VocabularyDecks
            .AsNoTracking()
            .Where(d => d.LanguageCode == lang && d.Visibility == DeckVisibility.Official)
            .Select(d => new
            {
                d.LevelTag,
                d.Title,
                d.Category,
                WordCount = d.Items.Count()
            })
            .ToListAsync();

        var readingCounts = await _db.ReadingPassages
            .AsNoTracking()
            .Where(r => r.LanguageCode == lang)
            .GroupBy(r => r.LevelTag)
            .Select(g => new { LevelTag = g.Key, Count = g.Count() })
            .ToListAsync();

        var readingMap = readingCounts.ToDictionary(x => x.LevelTag, x => x.Count, StringComparer.OrdinalIgnoreCase);

        // Keep every substantial tier (>= 300 sentences available)
        var tiers = new List<TranslationTierDto>();
        foreach (var grp in officialDecks.GroupBy(d => d.LevelTag, StringComparer.OrdinalIgnoreCase))
        {
            var levelTag = grp.First().LevelTag;
            var totalWords = grp.Sum(x => x.WordCount);
            readingMap.TryGetValue(levelTag, out var artCount);
            if (totalWords < 300) continue;

            var pool = await GetOrBuildTranslationPoolAsync(lang, levelTag);
            if (pool.Count < 300) continue;

            var topTopics = pool
                .Select(s => s.Topic)
                .Where(t => !string.IsNullOrWhiteSpace(t))
                .GroupBy(t => t)
                .OrderByDescending(g => g.Count())
                .Take(8)
                .Select(g => g.Key)
                .ToList();

            tiers.Add(new TranslationTierDto(
                levelTag,
                grp.First().Title,
                grp.First().Category,
                pool.Count,
                artCount,
                topTopics));
        }

        var order = TierOrderByLang.TryGetValue(lang, out var arr) ? arr : Array.Empty<string>();
        return tiers
            .OrderBy(t =>
            {
                var idx = Array.FindIndex(order, o => string.Equals(o, t.LevelTag, StringComparison.OrdinalIgnoreCase));
                return idx >= 0 ? idx : 999;
            })
            .ThenBy(t => t.LevelTag, StringComparer.OrdinalIgnoreCase)
            .ToList();
    }

    public async Task<TranslationRandomPackDto> GetRandomTranslationPackAsync(
        string languageCode,
        string levelTag,
        int count = 10,
        string? topic = null,
        IReadOnlyCollection<string>? excludeIds = null)
    {
        var lang = (languageCode ?? "en").Trim().ToLowerInvariant();
        var clampedCount = Math.Clamp(count, 3, 30);

        if (string.IsNullOrWhiteSpace(levelTag))
        {
            var tiers = await GetTranslationTiersAsync(lang);
            levelTag = tiers.FirstOrDefault()?.LevelTag ?? (lang == "zh" ? "HSK 1" : lang == "ko" ? "TOPIK 1" : "A1");
        }

        var pool = await GetOrBuildTranslationPoolAsync(lang, levelTag);
        var filtered = string.IsNullOrWhiteSpace(topic) || string.Equals(topic, "all", StringComparison.OrdinalIgnoreCase)
            ? pool
            : pool.Where(s => string.Equals(s.Topic, topic.Trim(), StringComparison.OrdinalIgnoreCase)).ToList();

        if (filtered.Count == 0) filtered = pool;

        var excludeSet = excludeIds is { Count: > 0 }
            ? new HashSet<string>(excludeIds, StringComparer.OrdinalIgnoreCase)
            : new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        var unseen = filtered.Where(s => !excludeSet.Contains(s.Id)).ToList();
        var seen = filtered.Where(s => excludeSet.Contains(s.Id)).ToList();

        ShuffleInPlace(unseen);
        var chosen = unseen.Take(clampedCount).ToList();

        if (chosen.Count < clampedCount && seen.Count > 0)
        {
            ShuffleInPlace(seen);
            chosen.AddRange(seen.Take(clampedCount - chosen.Count));
        }

        var seed = Random.Shared.Next(100000, 999999);
        var topicSuffix = !string.IsNullOrWhiteSpace(topic) && !string.Equals(topic, "all", StringComparison.OrdinalIgnoreCase)
            ? $" · Chủ đề {topic}"
            : "";

        return new TranslationRandomPackDto(
            lang,
            levelTag,
            $"Bài luyện dịch ngẫu nhiên {levelTag}{topicSuffix} (#{seed})",
            filtered.Count,
            chosen.Count,
            seed,
            chosen);
    }

    public async Task<List<TranslationArticleDto>> GetTranslationArticlesAsync(
        string languageCode,
        string? levelTag = null,
        bool randomize = false,
        int limit = 30)
    {
        var lang = (languageCode ?? "en").Trim().ToLowerInvariant();
        var allArticles = await GetOrBuildTranslationArticlesAsync(lang);

        IEnumerable<TranslationArticleDto> query = allArticles;
        if (!string.IsNullOrWhiteSpace(levelTag) && !string.Equals(levelTag, "all", StringComparison.OrdinalIgnoreCase))
        {
            query = query.Where(a => string.Equals(a.LevelTag, levelTag.Trim(), StringComparison.OrdinalIgnoreCase));
        }

        var list = query.ToList();
        if (randomize) ShuffleInPlace(list);

        return list.Take(Math.Clamp(limit, 1, 60)).ToList();
    }

    private async Task<List<TranslationArticleDto>> GetOrBuildTranslationArticlesAsync(string lang)
    {
        if (TranslationArticleCache.TryGetValue(lang, out var cached) && cached.Count > 0)
            return cached;

        var passages = await _db.ReadingPassages
            .AsNoTracking()
            .Where(r => r.LanguageCode == lang)
            .OrderBy(r => r.LevelTag)
            .ThenBy(r => r.Title)
            .ToListAsync();

        var articles = new List<TranslationArticleDto>();
        foreach (var p in passages)
        {
            var sentences = ExtractAlignedPassageSentences(p);
            if (sentences.Count == 0) continue;

            var summary = sentences[0].Vi.Length > 120
                ? sentences[0].Vi[..117] + "..."
                : sentences[0].Vi;

            articles.Add(new TranslationArticleDto(
                $"rp-{p.Id:N}",
                p.LanguageCode,
                p.LevelTag,
                string.IsNullOrWhiteSpace(p.Topic) ? "Đọc báo song ngữ" : p.Topic,
                p.Title,
                summary,
                sentences));
        }

        TranslationArticleCache[lang] = articles;
        return articles;
    }

    private async Task<List<TranslationSentenceDto>> GetOrBuildTranslationPoolAsync(string lang, string levelTag)
    {
        var cacheKey = $"{lang}:{levelTag}";
        if (TranslationPoolCache.TryGetValue(cacheKey, out var cached) && cached.Count > 0)
            return cached;

        var list = new List<TranslationSentenceDto>();
        var dedup = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        // 1. High-quality natural sentences from ReadingPassages of this (lang, levelTag)
        var passages = await _db.ReadingPassages
            .AsNoTracking()
            .Where(r => r.LanguageCode == lang && r.LevelTag == levelTag)
            .ToListAsync();

        foreach (var p in passages)
        {
            foreach (var s in ExtractAlignedPassageSentences(p))
            {
                var norm = NormalizeDedupKey(s.Target);
                if (norm.Length > 4 && dedup.Add(norm))
                    list.Add(s);
            }
        }

        // 2. Massive Official VocabularyItems example pool for this (lang, levelTag)
        var deckIds = await _db.VocabularyDecks
            .AsNoTracking()
            .Where(d => d.LanguageCode == lang && d.Visibility == DeckVisibility.Official && d.LevelTag == levelTag)
            .Select(d => d.Id)
            .ToListAsync();

        if (deckIds.Count > 0)
        {
            var items = await _db.VocabularyItems
                .AsNoTracking()
                .Where(i => deckIds.Contains(i.DeckId))
                .Select(i => new
                {
                    i.Id,
                    i.Word,
                    i.Phonetic,
                    i.PartOfSpeech,
                    i.MeaningVi,
                    i.ExamplesJson,
                    i.LanguageMetaJson
                })
                .ToListAsync();

            var isCjk = lang is "zh" or "ko";
            foreach (var it in items)
            {
                var parsedExamples = ParseVocabExamples(it.ExamplesJson);
                var topicLabel = ExtractTopicLabel(it.LanguageMetaJson);
                var shortMeaning = FirstGloss(it.MeaningVi);

                foreach (var ex in parsedExamples)
                {
                    var target = (ex.Sentence ?? "").Trim();
                    var vi = CleanVietnameseTranslation((ex.TranslationVi ?? "").Trim());
                    if (!IsCleanBilingualSentence(target, vi, isCjk)) continue;

                    var norm = NormalizeDedupKey(target);
                    if (!dedup.Add(norm)) continue;

                    var reading = !string.IsNullOrWhiteSpace(ex.Reading) ? ex.Reading.Trim() : (it.Phonetic ?? "").Trim();
                    var hint = BuildSmartGrammarHint(lang, it.Word, shortMeaning, it.PartOfSpeech, levelTag);

                    list.Add(new TranslationSentenceDto(
                        $"vb-{it.Id:N}",
                        levelTag,
                        topicLabel,
                        vi,
                        target,
                        reading,
                        it.Word,
                        shortMeaning,
                        it.PartOfSpeech,
                        hint,
                        "vocab_bank"));
                    break; // 1 cleanest example per word keeps pool super diverse
                }
            }
        }

        if (list.Count > 0)
        {
            TranslationPoolCache[cacheKey] = list;
        }
        return list;
    }

    private static List<TranslationSentenceDto> ExtractAlignedPassageSentences(ReadingPassage p)
    {
        var results = new List<TranslationSentenceDto>();
        var isCjk = p.LanguageCode is "zh" or "ko";

        var nativeParas = Regex.Split((p.ContentText ?? "").Trim(), @"\r?\n\s*\r?\n+")
            .Select(x => x.Trim()).Where(x => x.Length > 0).ToList();
        var viParas = Regex.Split((p.TranslationVi ?? "").Trim(), @"\r?\n\s*\r?\n+")
            .Select(x => x.Trim()).Where(x => x.Length > 0).ToList();
        var phParas = Regex.Split((p.PhoneticText ?? "").Trim(), @"\r?\n\s*\r?\n+")
            .Select(x => x.Trim()).Where(x => x.Length > 0).ToList();

        int paraCount = Math.Min(nativeParas.Count, viParas.Count);
        int seq = 0;

        for (int i = 0; i < paraCount; i++)
        {
            var nSents = SplitIntoSentences(nativeParas[i], isCjk);
            var vSents = SplitIntoSentences(viParas[i], false);
            var pSents = i < phParas.Count ? SplitIntoSentences(phParas[i], false) : new List<string>();

            if (nSents.Count == vSents.Count && nSents.Count > 0)
            {
                for (int k = 0; k < nSents.Count; k++)
                {
                    var target = nSents[k].Trim();
                    var vi = CleanVietnameseTranslation(vSents[k].Trim());
                    if (!IsCleanBilingualSentence(target, vi, isCjk)) continue;

                    seq++;
                    var ph = k < pSents.Count ? pSents[k].Trim() : "";
                    results.Add(new TranslationSentenceDto(
                        $"rp-{p.Id:N}-{seq}",
                        p.LevelTag,
                        string.IsNullOrWhiteSpace(p.Topic) ? "Đọc báo song ngữ" : p.Topic,
                        vi,
                        target,
                        ph,
                        p.Title,
                        p.Topic,
                        "Bài đọc",
                        BuildPassageGrammarHint(p.LanguageCode, p.LevelTag, p.Topic),
                        "reading"));
                }
            }
            else
            {
                var target = nativeParas[i];
                var vi = CleanVietnameseTranslation(viParas[i]);
                if (!IsCleanBilingualSentence(target, vi, isCjk)) continue;

                seq++;
                var ph = i < phParas.Count ? phParas[i] : "";
                results.Add(new TranslationSentenceDto(
                    $"rp-{p.Id:N}-{seq}",
                    p.LevelTag,
                    string.IsNullOrWhiteSpace(p.Topic) ? "Đọc báo song ngữ" : p.Topic,
                    vi,
                    target,
                    ph,
                    p.Title,
                    p.Topic,
                    "Đoạn văn",
                    BuildPassageGrammarHint(p.LanguageCode, p.LevelTag, p.Topic),
                    "reading"));
            }
        }

        return results;
    }

    private static List<string> SplitIntoSentences(string text, bool isCjk)
    {
        if (string.IsNullOrWhiteSpace(text)) return new List<string>();
        var pattern = isCjk
            ? @"(?<=[。！？.!?])\s*"
            : @"(?<=[.!?])\s+(?=[\p{Lu}""'„«0-9])";
        return Regex.Split(text.Trim(), pattern)
            .Select(s => s.Trim())
            .Where(s => s.Length > 2)
            .ToList();
    }

    private sealed record RawVocabExample(string? Sentence, string? Reading, string? TranslationVi);

    private static List<RawVocabExample> ParseVocabExamples(string? json)
    {
        if (string.IsNullOrWhiteSpace(json) || json.Length < 5) return new List<RawVocabExample>();
        try
        {
            return JsonSerializer.Deserialize<List<RawVocabExample>>(json, JsonOpts) ?? new List<RawVocabExample>();
        }
        catch
        {
            return new List<RawVocabExample>();
        }
    }

    private static string ExtractTopicLabel(string? metaJson)
    {
        if (string.IsNullOrWhiteSpace(metaJson) || metaJson.Length < 5) return "Tổng hợp";
        try
        {
            using var doc = JsonDocument.Parse(metaJson);
            if (doc.RootElement.TryGetProperty("topicId", out var prop))
            {
                var raw = (prop.GetString() ?? "").Trim();
                if (!string.IsNullOrWhiteSpace(raw))
                {
                    if (TopicLabelMap.TryGetValue(raw, out var mapped)) return mapped;
                    return raw;
                }
            }
        }
        catch
        {
            // ignore malformed meta
        }
        return "Tổng hợp";
    }

    private static string FirstGloss(string? meaningVi)
    {
        if (string.IsNullOrWhiteSpace(meaningVi)) return "";
        var first = meaningVi.Split(new[] { ';', '|', '\n' }, StringSplitOptions.RemoveEmptyEntries).FirstOrDefault()?.Trim() ?? "";
        if (first.Length > 60) first = first[..57] + "...";
        return first;
    }

    private static string CleanVietnameseTranslation(string vi)
    {
        if (string.IsNullOrWhiteSpace(vi)) return "";
        // Fix occasional unclosed parenthesis like "(hỏi số lượng." -> ""
        var openCount = vi.Count(c => c == '(');
        var closeCount = vi.Count(c => c == ')');
        if (openCount > closeCount)
        {
            var lastOpen = vi.LastIndexOf('(');
            if (lastOpen > 0)
            {
                vi = vi[..lastOpen].TrimEnd(' ', ',', ';') + ".";
            }
        }
        return vi.Trim();
    }

    private static bool IsCleanBilingualSentence(string target, string vi, bool isCjk)
    {
        if (string.IsNullOrWhiteSpace(target) || string.IsNullOrWhiteSpace(vi)) return false;
        if (isCjk)
        {
            if (target.Length < 4 || target.Length > 260) return false;
        }
        else
        {
            var wordCount = target.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
            if (wordCount < 3 || target.Length < 10 || target.Length > 340) return false;
        }
        if (vi.Length < 8 || vi.Length > 360) return false;
        if (target.Contains("TODO", StringComparison.OrdinalIgnoreCase) || target.Contains("http", StringComparison.OrdinalIgnoreCase))
            return false;
        return true;
    }

    private static string NormalizeDedupKey(string text)
        => Regex.Replace(text.ToLowerInvariant(), @"[\p{P}\p{S}\s]+", "");

    private static string BuildSmartGrammarHint(string lang, string word, string meaningVi, string pos, string levelTag)
    {
        var posPart = string.IsNullOrWhiteSpace(pos) ? "" : $" ({pos})";
        var baseTip = !string.IsNullOrWhiteSpace(meaningVi)
            ? $"Từ khóa {levelTag}: \"{word}\"{posPart} = {meaningVi}. "
            : $"Từ khóa {levelTag}: \"{word}\"{posPart}. ";

        return baseTip + lang switch
        {
            "zh" => "Chú ý trật tự: Chủ ngữ + Thời gian/Địa điểm + Động từ + Tân ngữ.",
            "ko" => "Động từ/tính từ đứng cuối câu; chú ý tiểu từ (-은/는, -이/가, -을/를) và đuôi câu lịch sự.",
            "de" => "Động từ chia đứng vị trí số 2; viết hoa tất cả danh từ và chú ý mạo từ der/die/das.",
            _ => "Chú ý thì động từ, mạo từ (a/an/the) và giới từ đi kèm từ khóa."
        };
    }

    private static string BuildPassageGrammarHint(string lang, string levelTag, string topic)
    {
        return lang switch
        {
            "zh" => $"Câu trích từ bài đọc chuẩn {levelTag} ({topic}). Chú ý cụm định ngữ đứng trước danh từ (…的…) và từ nối câu.",
            "ko" => $"Câu trích từ bài đọc chuẩn {levelTag} ({topic}). Chú ý liên kết mệnh đề (-고, -지만, -아서/어서) và đuôi kết câu.",
            "de" => $"Câu trích từ bài đọc chuẩn {levelTag} ({topic}). Chú ý vị trí động từ trong mệnh đề chính/phụ (weil, dass, wenn).",
            _ => $"Câu trích từ bài đọc chuẩn {levelTag} ({topic}). Giữ sát nghĩa tự nhiên, chú ý thì động từ và cụm từ cố định (collocation)."
        };
    }

    private static void ShuffleInPlace<T>(IList<T> items)
    {
        for (int i = items.Count - 1; i > 0; i--)
        {
            int j = Random.Shared.Next(i + 1);
            (items[i], items[j]) = (items[j], items[i]);
        }
    }

    private static (int Score, List<string> Matched, List<string> Missing) ScoreTranslationPair(
        string userText,
        string refText,
        bool isCjk)
    {
        static string StripPunct(string s)
            => Regex.Replace(s.ToLowerInvariant(), @"[\p{P}\p{S}]", " ").Trim();

        var uClean = StripPunct(userText);
        var rClean = StripPunct(refText);

        if (string.Equals(uClean.Replace(" ", ""), rClean.Replace(" ", ""), StringComparison.OrdinalIgnoreCase))
        {
            var allToks = TokenizeForTranslation(rClean, isCjk);
            return (100, allToks, new List<string>());
        }

        var uTokens = TokenizeForTranslation(uClean, isCjk);
        var rTokens = TokenizeForTranslation(rClean, isCjk);
        if (rTokens.Count == 0) return (0, new List<string>(), new List<string>());

        var uSet = new HashSet<string>(uTokens, StringComparer.OrdinalIgnoreCase);
        var matched = new List<string>();
        var missing = new List<string>();

        foreach (var rt in rTokens)
        {
            if (uSet.Contains(rt))
                matched.Add(rt);
            else
                missing.Add(rt);
        }

        double recall = (double)matched.Count / rTokens.Count;
        double precision = uTokens.Count > 0
            ? (double)uTokens.Count(t => rTokens.Contains(t, StringComparer.OrdinalIgnoreCase)) / uTokens.Count
            : 0;
        double f1 = (precision + recall) > 0 ? (2 * precision * recall) / (precision + recall) : 0;

        // Character similarity boost for morphological variations (e.g. German/Korean inflections)
        var uCompact = uClean.Replace(" ", "");
        var rCompact = rClean.Replace(" ", "");
        int dist = ComputeEditDistance(uCompact, rCompact);
        int maxLen = Math.Max(1, Math.Max(uCompact.Length, rCompact.Length));
        double charSim = Math.Max(0, 1.0 - (double)dist / maxLen);

        int score = (int)Math.Round(Math.Clamp((f1 * 0.65 + charSim * 0.35) * 100.0, 0, 100));
        return (score, matched.Distinct().ToList(), missing.Distinct().ToList());
    }

    private static List<string> TokenizeForTranslation(string clean, bool isCjk)
    {
        if (isCjk)
        {
            return clean.Where(c => !char.IsWhiteSpace(c)).Select(c => c.ToString()).ToList();
        }
        return clean.Split(' ', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();
    }

    private static int ComputeEditDistance(string a, string b)
    {
        if (a.Length == 0) return b.Length;
        if (b.Length == 0) return a.Length;
        int n = a.Length, m = b.Length;
        var prev = new int[m + 1];
        var curr = new int[m + 1];
        for (int j = 0; j <= m; j++) prev[j] = j;
        for (int i = 1; i <= n; i++)
        {
            curr[0] = i;
            for (int j = 1; j <= m; j++)
            {
                int cost = a[i - 1] == b[j - 1] ? 0 : 1;
                curr[j] = Math.Min(Math.Min(curr[j - 1] + 1, prev[j] + 1), prev[j - 1] + cost);
            }
            (prev, curr) = (curr, prev);
        }
        return prev[m];
    }
}
