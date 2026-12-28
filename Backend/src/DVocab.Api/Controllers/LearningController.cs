using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DVocab.Api.Controllers;

[Route("api/learning")]
public class LearningController : ApiControllerBase
{
    private readonly ISrsAndStreakService _learning;
    private readonly IAuthService _auth;

    public LearningController(ISrsAndStreakService learning, IAuthService auth)
    {
        _learning = learning;
        _auth = auth;
    }

    [HttpGet("srs")]
    public async Task<ActionResult<SrsDashboardDto>> GetSrsDashboard([FromQuery] string? language = null)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _learning.GetSrsDashboardAsync(userId, language));
    }

    [HttpPost("srs/review")]
    public async Task<ActionResult<SrsReviewResponse>> SubmitSrsReview([FromBody] SrsReviewRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _learning.SubmitSrsReviewAsync(userId, request));
    }

    [HttpPost("session/complete")]
    public async Task<ActionResult<CompleteSessionResponse>> CompleteSession([FromBody] CompleteSessionRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _learning.CompleteStudySessionAsync(userId, request));
    }

    [HttpGet("streak")]
    public async Task<ActionResult<StreakSummaryDto>> GetStreak()
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _learning.GetStreakSummaryAsync(userId));
    }

    [HttpPost("streak/buy-freeze")]
    public async Task<ActionResult<BuyFreezeResponse>> BuyFreeze()
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _learning.BuyStreakFreezeAsync(userId));
    }
}
