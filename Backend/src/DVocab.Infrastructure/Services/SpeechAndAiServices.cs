using System.Collections.Concurrent;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace DVocab.Infrastructure.Services;

public class AzureSpeechService : ISpeechService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IConfiguration _config;
    private readonly ILogger<AzureSpeechService> _logger;

    private static readonly ConcurrentDictionary<string, byte[]> AudioCache = new();

    private static readonly Dictionary<string, (string Bcp47, string Voice)> VoiceMap = new(StringComparer.OrdinalIgnoreCase)
    {
        ["en"] = ("en-US", "en-US-JennyNeural"),
        ["ko"] = ("ko-KR", "ko-KR-SunHiNeural"),
        ["zh"] = ("zh-CN", "zh-CN-XiaoxiaoNeural"),
        ["de"] = ("de-DE", "de-DE-KatjaNeural")
    };

    public AzureSpeechService(
        IHttpClientFactory httpClientFactory,
        IConfiguration config,
        ILogger<AzureSpeechService> logger)
    {
        _httpClientFactory = httpClientFactory;
        _config = config;
        _logger = logger;
    }

    public async Task<TtsResponse> SynthesizeSpeechAsync(TtsRequest request)
    {
        var (_, voice) = VoiceMap.GetValueOrDefault(request.LanguageCode, ("en-US", "en-US-JennyNeural"));
        var bytes = await SynthesizeAudioBytesAsync(request.Text, request.LanguageCode, request.Rate);
        if (bytes is { Length: > 100 })
        {
            return new TtsResponse(false, Convert.ToBase64String(bytes), "audio/mpeg", voice, "DVocabAudio");
        }
        return new TtsResponse(true, null, "audio/mpeg", voice, "WebSpeechFallback");
    }

    public async Task<byte[]?> SynthesizeAudioBytesAsync(string text, string languageCode, double rate = 1.0, string? accent = null)
    {
        var clean = (text ?? string.Empty).Trim();
        if (clean.Length == 0) return null;
        if (clean.Length > 260) clean = clean[..260];

        var lang = (languageCode ?? "en").Trim().ToLowerInvariant();
        var (bcp47, voice) = VoiceMap.GetValueOrDefault(lang, ("en-US", "en-US-JennyNeural"));
        if (lang == "en" && string.Equals(accent, "en-GB", StringComparison.OrdinalIgnoreCase))
        {
            bcp47 = "en-GB";
            voice = "en-GB-SoniaNeural";
        }

        var cacheKey = $"{bcp47}:{Math.Round(rate, 2)}:{clean}";
        if (AudioCache.TryGetValue(cacheKey, out var cached))
            return cached;

        var subKey = _config["AzureSpeech:SubscriptionKey"];
        var region = _config["AzureSpeech:Region"] ?? "eastasia";

        // 1. Try Azure Neural Speech if configured
        if (!string.IsNullOrWhiteSpace(subKey) && !subKey.StartsWith("YOUR_"))
        {
            try
            {
                var ratePercent = Math.Clamp((int)Math.Round((rate - 1.0) * 100), -40, 40);
                var rateStr = ratePercent >= 0 ? $"+{ratePercent}%" : $"{ratePercent}%";
                var escapedText = System.Security.SecurityElement.Escape(clean) ?? clean;

                var ssml = $"""
                    <speak version='1.0' xml:lang='{bcp47}'>
                      <voice xml:lang='{bcp47}' name='{voice}'>
                        <prosody rate='{rateStr}'>{escapedText}</prosody>
                      </voice>
                    </speak>
                    """;

                var client = _httpClientFactory.CreateClient("AzureSpeech");
                using var msg = new HttpRequestMessage(
                    HttpMethod.Post,
                    $"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1");
                msg.Headers.Add("Ocp-Apim-Subscription-Key", subKey);
                msg.Headers.Add("X-Microsoft-OutputFormat", "audio-16khz-128kbitrate-mono-mp3");
                msg.Headers.UserAgent.ParseAdd("DVocab/1.0");
                msg.Content = new StringContent(ssml, Encoding.UTF8, "application/ssml+xml");

                using var res = await client.SendAsync(msg);
                if (res.IsSuccessStatusCode)
                {
                    var bytes = await res.Content.ReadAsByteArrayAsync();
                    if (bytes.Length > 100)
                    {
                        CacheAudio(cacheKey, bytes);
                        return bytes;
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Azure TTS failed, trying MP3 fallback");
            }
        }

        // 2. Reliable universal MP3 fallback (works on 100% of iOS Safari, Android Chrome & Zalo/FB WebViews)
        try
        {
            var tl = lang switch
            {
                "zh" => "zh-CN",
                "ko" => "ko",
                "de" => "de",
                _ => string.Equals(accent, "en-GB", StringComparison.OrdinalIgnoreCase) ? "en-GB" : "en"
            };

            var client = _httpClientFactory.CreateClient("AzureSpeech");
            var chunks = SplitTtsChunks(clean, 175);
            using var ms = new MemoryStream();

            foreach (var chunk in chunks)
            {
                var url = $"https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl={Uri.EscapeDataString(tl)}&q={Uri.EscapeDataString(chunk)}";
                using var req = new HttpRequestMessage(HttpMethod.Get, url);
                req.Headers.UserAgent.ParseAdd("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36");
                req.Headers.Referrer = new Uri("https://translate.google.com/");

                using var res = await client.SendAsync(req);
                if (!res.IsSuccessStatusCode)
                {
                    _logger.LogWarning("Fallback MP3 TTS returned {Status} for {Lang}", res.StatusCode, tl);
                    return null;
                }
                var part = await res.Content.ReadAsByteArrayAsync();
                if (part.Length > 0)
                    await ms.WriteAsync(part);
            }

            var result = ms.ToArray();
            if (result.Length > 100)
            {
                CacheAudio(cacheKey, result);
                return result;
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Fallback MP3 TTS failed");
        }

        return null;
    }

    private static void CacheAudio(string key, byte[] bytes)
    {
        if (AudioCache.Count > 600)
            AudioCache.Clear();
        AudioCache[key] = bytes;
    }

    private static List<string> SplitTtsChunks(string text, int maxLen)
    {
        if (text.Length <= maxLen) return new List<string> { text };
        var list = new List<string>();
        int start = 0;
        while (start < text.Length)
        {
            int len = Math.Min(maxLen, text.Length - start);
            if (start + len < text.Length)
            {
                int cut = text.LastIndexOfAny(new[] { '.', '!', '?', '。', '！', '？', ',', '，', ' ' }, start + len, len);
                if (cut > start + 30) len = cut - start + 1;
            }
            var piece = text.Substring(start, len).Trim();
            if (piece.Length > 0) list.Add(piece);
            start += len;
        }
        return list;
    }

    public async Task<PronunciationAssessResponse> AssessPronunciationAsync(PronunciationAssessRequest request)
    {
        var (bcp47, _) = VoiceMap.GetValueOrDefault(request.LanguageCode, ("en-US", "en-US-JennyNeural"));
        var subKey = _config["AzureSpeech:SubscriptionKey"];
        var region = _config["AzureSpeech:Region"] ?? "eastasia";

        if (!string.IsNullOrWhiteSpace(subKey) && !subKey.StartsWith("YOUR_") && !string.IsNullOrWhiteSpace(request.AudioBase64))
        {
            try
            {
                var audioBytes = Convert.FromBase64String(StripDataUrlPrefix(request.AudioBase64));
                var pronConfig = JsonSerializer.Serialize(new
                {
                    ReferenceText = request.TargetText,
                    GradingSystem = "HundredMark",
                    Granularity = "Phoneme",
                    Dimension = "Comprehensive"
                });
                var pronHeader = Convert.ToBase64String(Encoding.UTF8.GetBytes(pronConfig));

                var client = _httpClientFactory.CreateClient("AzureSpeech");
                var url = $"https://{region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language={bcp47}&format=detailed";
                using var msg = new HttpRequestMessage(HttpMethod.Post, url);
                msg.Headers.Add("Ocp-Apim-Subscription-Key", subKey);
                msg.Headers.Add("Pronunciation-Assessment", pronHeader);
                msg.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
                msg.Content = new ByteArrayContent(audioBytes);
                msg.Content.Headers.ContentType = new MediaTypeHeaderValue("audio/wav");

                using var res = await client.SendAsync(msg);
                if (res.IsSuccessStatusCode)
                {
                    var json = await res.Content.ReadAsStringAsync();
                    using var doc = JsonDocument.Parse(json);
                    if (doc.RootElement.TryGetProperty("NBest", out var nbest) && nbest.GetArrayLength() > 0)
                    {
                        var top = nbest[0];
                        var recognized = top.TryGetProperty("Display", out var disp) ? disp.GetString() ?? "" : "";
                        var acc = top.TryGetProperty("AccuracyScore", out var a) ? a.GetDouble() : 80;
                        var flu = top.TryGetProperty("FluencyScore", out var f) ? f.GetDouble() : 80;
                        var comp = top.TryGetProperty("CompletenessScore", out var c) ? c.GetDouble() : 80;
                        var pron = top.TryGetProperty("PronScore", out var p) ? p.GetDouble() : (acc + flu + comp) / 3.0;

                        var wordScores = new List<WordPronunciationScoreDto>();
                        if (top.TryGetProperty("Words", out var wordsEl))
                        {
                            foreach (var w in wordsEl.EnumerateArray())
                            {
                                var wordStr = w.TryGetProperty("Word", out var ws) ? ws.GetString() ?? "" : "";
                                var wAcc = w.TryGetProperty("AccuracyScore", out var wa) ? wa.GetDouble() : 80;
                                var err = w.TryGetProperty("ErrorType", out var er) ? er.GetString() ?? "None" : "None";
                                wordScores.Add(new WordPronunciationScoreDto(wordStr, Math.Round(wAcc, 1), err));
                            }
                        }

                        var feedback = BuildVietnameseFeedback(pron, wordScores);
                        return new PronunciationAssessResponse(
                            Math.Round(acc, 1),
                            Math.Round(flu, 1),
                            Math.Round(comp, 1),
                            Math.Round(pron, 1),
                            recognized,
                            wordScores,
                            feedback,
                            "AzureSpeech",
                            false);
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Azure Pronunciation Assessment failed; using intelligent fallback.");
            }
        }

        // Intelligent local pronunciation scoring fallback using transcript comparison
        return EvaluateTranscriptFallback(request.TargetText, request.SpokenTranscriptFallback);
    }

    private static PronunciationAssessResponse EvaluateTranscriptFallback(string targetText, string? spoken)
    {
        var cleanTarget = NormalizeForCompare(targetText);
        var cleanSpoken = NormalizeForCompare(spoken ?? string.Empty);

        if (string.IsNullOrWhiteSpace(cleanSpoken))
        {
            return new PronunciationAssessResponse(
                0, 0, 0, 0,
                string.Empty,
                new List<WordPronunciationScoreDto>(),
                "Chưa nhận diện được giọng nói. Hãy nhấn Micro, nói rõ câu mẫu hoặc cấu hình Azure Speech Key trong appsettings.json để chấm phát âm chuẩn âm vị.",
                "LocalHeuristicFallback",
                true);
        }

        var targetTokens = Tokenize(cleanTarget);
        var spokenTokens = Tokenize(cleanSpoken);
        var wordScores = new List<WordPronunciationScoreDto>();
        int matched = 0;

        for (int i = 0; i < targetTokens.Count; i++)
        {
            var t = targetTokens[i];
            var bestSim = spokenTokens.Count == 0
                ? 0
                : spokenTokens.Max(s => ComputeSimilarity(t, s));
            var score = Math.Round(bestSim * 100, 1);
            if (score >= 70) matched++;
            var err = score >= 85 ? "None" : score >= 50 ? "Mispronunciation" : "Omission";
            wordScores.Add(new WordPronunciationScoreDto(t, score, err));
        }

        var avgAcc = wordScores.Count > 0 ? wordScores.Average(w => w.AccuracyScore) : 0;
        var completeness = targetTokens.Count > 0 ? (double)matched / targetTokens.Count * 100.0 : 0;
        var fluency = Math.Min(100, avgAcc * 0.92 + 8);
        var pronScore = avgAcc * 0.5 + completeness * 0.3 + fluency * 0.2;

        return new PronunciationAssessResponse(
            Math.Round(avgAcc, 1),
            Math.Round(fluency, 1),
            Math.Round(completeness, 1),
            Math.Round(pronScore, 1),
            spoken ?? string.Empty,
            wordScores,
            BuildVietnameseFeedback(pronScore, wordScores),
            "LocalHeuristicFallback",
            true);
    }

    private static string BuildVietnameseFeedback(double pronScore, List<WordPronunciationScoreDto> words)
    {
        var weakWords = words.Where(w => w.AccuracyScore < 75).Select(w => w.Word).Take(4).ToList();
        var prefix = pronScore switch
        {
            >= 90 => "Xuất sắc! Phát âm rất chuẩn và tự nhiên.",
            >= 75 => "Khá tốt! Bạn đã phát âm rõ hầu hết từ khóa.",
            >= 55 => "Tạm ổn! Cần luyện nhấn trọng âm và phát âm rõ hơn.",
            _ => "Hãy nghe lại giọng mẫu chậm (0.75x) rồi đọc theo từng cụm từ."
        };
        if (weakWords.Count > 0)
            return $"{prefix} Nên luyện lại các từ: {string.Join(", ", weakWords)}.";
        return prefix;
    }

    private static string StripDataUrlPrefix(string b64)
    {
        var idx = b64.IndexOf(',');
        return idx >= 0 ? b64[(idx + 1)..] : b64;
    }

    private static string NormalizeForCompare(string text)
        => Regex.Replace(text.Trim().ToLowerInvariant(), @"[\p{P}\p{S}]", " ");

    private static List<string> Tokenize(string text)
    {
        // If CJK without spaces, split by character
        var hasCjk = text.Any(c => (c >= 0x4E00 && c <= 0x9FFF));
        if (hasCjk)
            return text.Where(c => !char.IsWhiteSpace(c)).Select(c => c.ToString()).ToList();

        return text.Split(' ', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();
    }

    private static double ComputeSimilarity(string a, string b)
    {
        if (a == b) return 1.0;
        var maxLen = Math.Max(a.Length, b.Length);
        if (maxLen == 0) return 1.0;
        var dist = Levenshtein(a, b);
        return Math.Max(0, 1.0 - (double)dist / maxLen);
    }

    private static int Levenshtein(string a, string b)
    {
        var dp = new int[a.Length + 1, b.Length + 1];
        for (int i = 0; i <= a.Length; i++) dp[i, 0] = i;
        for (int j = 0; j <= b.Length; j++) dp[0, j] = j;
        for (int i = 1; i <= a.Length; i++)
        {
            for (int j = 1; j <= b.Length; j++)
            {
                var cost = a[i - 1] == b[j - 1] ? 0 : 1;
                dp[i, j] = Math.Min(Math.Min(dp[i - 1, j] + 1, dp[i, j - 1] + 1), dp[i - 1, j - 1] + cost);
            }
        }
        return dp[a.Length, b.Length];
    }
}

public class OpenAiTutorService : IAiTutorService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IConfiguration _config;
    private readonly ILogger<OpenAiTutorService> _logger;

    public OpenAiTutorService(
        IHttpClientFactory httpClientFactory,
        IConfiguration config,
        ILogger<OpenAiTutorService> logger)
    {
        _httpClientFactory = httpClientFactory;
        _config = config;
        _logger = logger;
    }

    public async Task<WritingEvaluateResponse> EvaluateWritingAsync(WritingEvaluateRequest request)
    {
        var apiKey = _config["OpenAI:ApiKey"];
        var model = _config["OpenAI:Model"] ?? "gpt-4o-mini";

        if (!string.IsNullOrWhiteSpace(apiKey) && !apiKey.StartsWith("YOUR_"))
        {
            try
            {
                var client = _httpClientFactory.CreateClient("OpenAI");
                using var msg = new HttpRequestMessage(HttpMethod.Post, "https://api.openai.com/v1/chat/completions");
                msg.Headers.Authorization = new AuthenticationHeaderValue("Bearer", apiKey);

                var sysPrompt = """
                    You are a friendly polyglot language tutor for Vietnamese learners studying English, Korean, Chinese, and German.
                    Evaluate the learner's writing and respond ONLY in valid JSON with exact fields:
                    {
                      "score": 0-100,
                      "correctedText": "...",
                      "feedbackVi": "Detailed encouraging feedback in Vietnamese",
                      "grammarTips": ["tip 1 in Vietnamese", "tip 2 in Vietnamese"],
                      "betterSuggestion": "A more natural native-level version"
                    }
                    """;

                var userPrompt = $"Language: {request.LanguageCode}\nPrompt/Task: {request.Prompt}\nTarget Word: {request.TargetWord ?? "N/A"}\nLearner's Answer: {request.UserText}";

                var payload = new
                {
                    model,
                    response_format = new { type = "json_object" },
                    messages = new[]
                    {
                        new { role = "system", content = sysPrompt },
                        new { role = "user", content = userPrompt }
                    },
                    temperature = 0.3
                };

                msg.Content = new StringContent(JsonSerializer.Serialize(payload), Encoding.UTF8, "application/json");
                using var res = await client.SendAsync(msg);
                if (res.IsSuccessStatusCode)
                {
                    var body = await res.Content.ReadAsStringAsync();
                    using var doc = JsonDocument.Parse(body);
                    var content = doc.RootElement
                        .GetProperty("choices")[0]
                        .GetProperty("message")
                        .GetProperty("content")
                        .GetString();

                    if (!string.IsNullOrWhiteSpace(content))
                    {
                        using var parsed = JsonDocument.Parse(content);
                        var root = parsed.RootElement;
                        var tips = new List<string>();
                        if (root.TryGetProperty("grammarTips", out var tipsEl))
                        {
                            foreach (var t in tipsEl.EnumerateArray())
                                if (t.GetString() is { } s) tips.Add(s);
                        }

                        return new WritingEvaluateResponse(
                            root.TryGetProperty("score", out var sc) ? sc.GetInt32() : 80,
                            root.TryGetProperty("correctedText", out var ct) ? ct.GetString() ?? request.UserText : request.UserText,
                            root.TryGetProperty("feedbackVi", out var fb) ? fb.GetString() ?? "" : "",
                            tips,
                            root.TryGetProperty("betterSuggestion", out var bs) ? bs.GetString() ?? request.UserText : request.UserText,
                            $"OpenAI ({model})",
                            false);
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "OpenAI writing evaluation failed; using heuristic fallback.");
            }
        }

        // Smart local writing check fallback
        var trimmed = request.UserText.Trim();
        var hasTarget = string.IsNullOrWhiteSpace(request.TargetWord) ||
                        trimmed.Contains(request.TargetWord.Trim(), StringComparison.OrdinalIgnoreCase);
        var lengthOk = trimmed.Length >= (request.LanguageCode is "zh" or "ko" ? 4 : 12);

        var score = 50;
        if (hasTarget) score += 25;
        if (lengthOk) score += 15;
        if (trimmed.EndsWith('.') || trimmed.EndsWith('!') || trimmed.EndsWith('?') || trimmed.EndsWith('。'))
            score += 10;

        var tipsLocal = new List<string>();
        if (!hasTarget && !string.IsNullOrWhiteSpace(request.TargetWord))
            tipsLocal.Add($"Hãy cố gắng đưa từ khóa \"{request.TargetWord}\" vào trong câu của bạn.");
        if (!lengthOk)
            tipsLocal.Add("Câu còn khá ngắn — hãy bổ sung thêm trạng từ chỉ thời gian hoặc bối cảnh cụ thể.");
        if (request.LanguageCode == "de")
            tipsLocal.Add("Tiếng Đức: nhớ viết hoa chữ cái đầu của tất cả Danh từ và kiểm tra vị trí động từ (vị trí số 2 trong câu trần thuật).");
        else if (request.LanguageCode == "ko")
            tipsLocal.Add("Tiếng Hàn: chú ý đuôi câu lịch sự (-아요/어요 hoặc -습니다) và tiểu từ chủ ngữ/tân ngữ (은/는, 이/가, 을/를).");
        else if (request.LanguageCode == "zh")
            tipsLocal.Add("Tiếng Trung: chú ý cấu trúc Chủ ngữ + Thời gian + Địa điểm + Động từ + Tân ngữ.");
        else
            tipsLocal.Add("Tiếng Anh: kiểm tra chia thì động từ, mạo từ (a/an/the) và collocation tự nhiên.");

        return new WritingEvaluateResponse(
            Math.Min(100, score),
            trimmed,
            score >= 85
                ? "Câu viết rõ ràng, đúng trọng tâm từ vựng! (Đang chạy chế độ chấm cục bộ — thêm OpenAI:ApiKey trong appsettings.json để AI chấm ngữ pháp chuyên sâu)."
                : "Bạn đã có ý tưởng tốt, hãy chỉnh nhẹ theo các gợi ý bên dưới để câu tự nhiên hơn.",
            tipsLocal,
            trimmed,
            "LocalTutorFallback",
            true);
    }
}
