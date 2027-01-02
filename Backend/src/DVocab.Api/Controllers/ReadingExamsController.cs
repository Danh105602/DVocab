using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DVocab.Api.Controllers;

[Route("api")]
public class ReadingExamsController : ApiControllerBase
{
    private readonly IReadingAndExamService _service;
    private readonly IAuthService _auth;

    public ReadingExamsController(IReadingAndExamService service, IAuthService auth)
    {
        _service = service;
        _auth = auth;
    }

    [HttpGet("reading")]
    public async Task<ActionResult<List<ReadingPassageDto>>> GetPassages([FromQuery] string? language = null)
        => Ok(await _service.GetReadingPassagesAsync(language));

    [HttpGet("reading/tiers")]
    public async Task<ActionResult<List<ReadingTierDto>>> GetReadingTiers([FromQuery] string language = "en")
        => Ok(await _service.GetReadingTiersAsync(language));

    [HttpGet("reading/random")]
    public async Task<ActionResult<ReadingRandomPackDto>> GetRandomReadingPack(
        [FromQuery] string language = "en",
        [FromQuery] string level = "",
        [FromQuery] int count = 6,
        [FromQuery] string? topic = null,
        [FromQuery] string? excludeIds = null)
    {
        var excluded = string.IsNullOrWhiteSpace(excludeIds)
            ? null
            : excludeIds.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);
        return Ok(await _service.GetRandomReadingPackAsync(language, level, count, topic, excluded));
    }

    [HttpGet("reading/{id:guid}")]
    public async Task<ActionResult<ReadingPassageDto>> GetPassage(Guid id)
    {
        var p = await _service.GetReadingPassageByIdAsync(id);
        return p is null ? NotFound() : Ok(p);
    }

    [HttpPost("reading/submit")]
    public async Task<ActionResult<SubmitReadingResponse>> SubmitReading([FromBody] SubmitReadingRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _service.SubmitReadingAsync(userId, request));
    }

    [HttpGet("exams")]
    public async Task<ActionResult<List<ExamSummaryDto>>> GetExams(
        [FromQuery] string? language = null,
        [FromQuery] string? level = null)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _service.GetExamsAsync(userId, language, level));
    }

    [HttpPost("exams/generate")]
    public async Task<ActionResult<ExamDetailDto>> GenerateExam([FromBody] GenerateExamRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _service.GenerateLevelExamAsync(userId, request));
    }

    [HttpGet("exams/{examId:guid}")]
    public async Task<ActionResult<ExamDetailDto>> GetExamDetail(Guid examId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var detail = await _service.GetExamDetailAsync(userId, examId);
        return detail is null ? NotFound() : Ok(detail);
    }

    [HttpPost("exams/{examId:guid}/submit")]
    public async Task<ActionResult<ExamResultDto>> SubmitExam(Guid examId, [FromBody] SubmitExamRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _service.SubmitExamAsync(userId, examId, request));
    }

    [HttpGet("exams/attempts")]
    public async Task<ActionResult<List<ExamAttemptSummaryDto>>> GetAttempts()
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _service.GetUserExamAttemptsAsync(userId));
    }
}
