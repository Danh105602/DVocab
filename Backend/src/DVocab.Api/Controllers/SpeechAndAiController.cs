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

    [HttpPost("speech/assess")]
    public async Task<ActionResult<PronunciationAssessResponse>> AssessPronunciation([FromBody] PronunciationAssessRequest request)
        => Ok(await _speech.AssessPronunciationAsync(request));

    [HttpPost("ai/evaluate-writing")]
    public async Task<ActionResult<WritingEvaluateResponse>> EvaluateWriting([FromBody] WritingEvaluateRequest request)
        => Ok(await _ai.EvaluateWritingAsync(request));
}
