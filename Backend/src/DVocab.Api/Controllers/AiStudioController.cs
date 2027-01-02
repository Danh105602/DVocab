using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DVocab.Api.Controllers;

[Route("api/ai-studio")]
public class AiStudioController : ApiControllerBase
{
    private readonly IAiStudioService _studio;
    private readonly IAuthService _auth;

    public AiStudioController(IAiStudioService studio, IAuthService auth)
    {
        _studio = studio;
        _auth = auth;
    }

    [HttpGet("status")]
    public async Task<ActionResult<AiProviderStatusDto>> GetStatus()
    {
        return Ok(await _studio.GetAiStatusAsync());
    }

    [HttpPost("chat")]
    public async Task<ActionResult<AiChatResponse>> Chat([FromBody] AiChatRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _studio.ChatWithTutorAsync(userId, request));
    }

    [HttpPost("roleplay")]
    public async Task<ActionResult<RoleplayTurnResponse>> Roleplay([FromBody] RoleplayTurnRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _studio.ReplyRoleplayAsync(userId, request));
    }

    [HttpPost("grade-essay")]
    public async Task<ActionResult<EssayRubricResponse>> GradeEssay([FromBody] EssayRubricRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _studio.GradeEssayAsync(userId, request));
    }

    [HttpPost("grade-translation")]
    public async Task<ActionResult<GradeTranslationResponse>> GradeTranslation([FromBody] GradeTranslationRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _studio.GradeTranslationAsync(userId, request));
    }

    [HttpGet("translation-tiers")]
    public async Task<ActionResult<List<TranslationTierDto>>> GetTranslationTiers([FromQuery] string language = "en")
    {
        return Ok(await _studio.GetTranslationTiersAsync(language));
    }

    [HttpGet("translation-random")]
    public async Task<ActionResult<TranslationRandomPackDto>> GetRandomTranslationPack(
        [FromQuery] string language = "en",
        [FromQuery] string level = "",
        [FromQuery] int count = 10,
        [FromQuery] string? topic = null,
        [FromQuery] string? excludeIds = null)
    {
        var excluded = string.IsNullOrWhiteSpace(excludeIds)
            ? null
            : excludeIds.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        return Ok(await _studio.GetRandomTranslationPackAsync(language, level, count, topic, excluded));
    }

    [HttpGet("translation-articles")]
    public async Task<ActionResult<List<TranslationArticleDto>>> GetTranslationArticles(
        [FromQuery] string language = "en",
        [FromQuery] string? level = null,
        [FromQuery] bool random = false,
        [FromQuery] int limit = 30)
    {
        return Ok(await _studio.GetTranslationArticlesAsync(language, level, random, limit));
    }

    [HttpPost("extract-vocab")]
    public async Task<ActionResult<SmartVocabExtractResponse>> ExtractVocab([FromBody] SmartVocabExtractRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _studio.ExtractVocabularyAsync(userId, request));
    }

    [HttpGet("analytics")]
    public async Task<ActionResult<AnalyticsOverviewDto>> GetAnalytics()
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _studio.GetAnalyticsOverviewAsync(userId));
    }

    [HttpPost("claim-quest")]
    public async Task<ActionResult<ClaimQuestResponse>> ClaimQuest([FromBody] ClaimQuestRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _studio.ClaimQuestRewardAsync(userId, request));
    }
}
