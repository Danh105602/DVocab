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
