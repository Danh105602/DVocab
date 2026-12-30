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
