using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DVocab.Api.Controllers;

[Route("api")]
public class SpeechAndAiController : ApiControllerBase
{
    private readonly ISpeechService _speech;
    private readonly IAiTutorService _ai;

    public SpeechAndAiController(ISpeechService speech, IAiTutorService ai)
    {
        _speech = speech;
        _ai = ai;
    }

    [HttpPost("speech/tts")]
    public async Task<ActionResult<TtsResponse>> SynthesizeSpeech([FromBody] TtsRequest request)
        => Ok(await _speech.SynthesizeSpeechAsync(request));

    /// <summary>
    /// Direct streamable MP3 endpoint for instant synchronous HTMLAudio playback on iOS Safari, Android Chrome & mobile WebViews.
    /// </summary>
    [HttpGet("speech/audio")]
    public async Task<IActionResult> StreamAudio(
        [FromQuery] string text,
        [FromQuery] string lang = "en",
        [FromQuery] double rate = 1.0,
        [FromQuery] string? accent = null)
    {
        if (string.IsNullOrWhiteSpace(text)) return BadRequest();
        var bytes = await _speech.SynthesizeAudioBytesAsync(text, lang, rate, accent);
        if (bytes is null || bytes.Length == 0)
            return NotFound();

        Response.Headers.CacheControl = "public, max-age=86400";
        return File(bytes, "audio/mpeg", enableRangeProcessing: true);
    }

    [HttpPost("speech/assess")]
    public async Task<ActionResult<PronunciationAssessResponse>> AssessPronunciation([FromBody] PronunciationAssessRequest request)
        => Ok(await _speech.AssessPronunciationAsync(request));

    [HttpPost("ai/evaluate-writing")]
    public async Task<ActionResult<WritingEvaluateResponse>> EvaluateWriting([FromBody] WritingEvaluateRequest request)
        => Ok(await _ai.EvaluateWritingAsync(request));
}
