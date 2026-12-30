using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DVocab.Api.Controllers;

[Route("api/vocabulary")]
public class VocabularyController : ApiControllerBase
{
    private readonly IVocabularyService _vocab;
    private readonly IAuthService _auth;

    public VocabularyController(IVocabularyService vocab, IAuthService auth)
    {
        _vocab = vocab;
        _auth = auth;
    }

    [HttpGet("languages")]
    public async Task<ActionResult<List<LanguageDto>>> GetLanguages()
        => Ok(await _vocab.GetLanguagesAsync());

    [HttpGet("dictionary")]
    public async Task<ActionResult<List<DictionaryEntryDto>>> SearchDictionary(
        [FromQuery] string q = "",
        [FromQuery] string? language = null,
        [FromQuery] int limit = 30)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _vocab.SearchDictionaryAsync(userId, q, language, limit));
    }

    [HttpGet("decks")]
    public async Task<ActionResult<List<VocabularyDeckSummaryDto>>> GetDecks(
        [FromQuery] string? language = null,
        [FromQuery] string? level = null,
        [FromQuery] string? category = null,
        [FromQuery] string? search = null)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _vocab.GetDecksAsync(userId, language, level, category, search));
    }

    [HttpGet("decks/{deckId:guid}/topics")]
    public async Task<ActionResult<DeckTopicsResponseDto>> GetDeckTopics(Guid deckId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var topics = await _vocab.GetDeckTopicsAsync(userId, deckId);
        return topics is null ? NotFound() : Ok(topics);
    }

    [HttpGet("decks/{deckId:guid}")]
    public async Task<ActionResult<VocabularyDeckDetailDto>> GetDeckDetail(
        Guid deckId,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 50,
        [FromQuery] string? search = null,
        [FromQuery] string? topicId = null)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var detail = await _vocab.GetDeckDetailAsync(userId, deckId, page, pageSize, search, topicId);
        return detail is null ? NotFound() : Ok(detail);
    }

    [HttpPost("decks")]
    public async Task<ActionResult<VocabularyDeckDetailDto>> CreateDeck([FromBody] CreateDeckRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var created = await _vocab.CreateDeckAsync(userId, request);
        return CreatedAtAction(nameof(GetDeckDetail), new { deckId = created.Summary.Id }, created);
    }

    [HttpPost("decks/{deckId:guid}/items")]
    public async Task<ActionResult<VocabularyItemDto>> AddWord(Guid deckId, [FromBody] CreateVocabularyItemRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _vocab.AddWordToDeckAsync(userId, deckId, request));
    }

    [HttpPost("decks/{deckId:guid}/clone")]
    public async Task<ActionResult<VocabularyDeckDetailDto>> CloneDeck(Guid deckId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var cloned = await _vocab.CloneDeckAsync(userId, deckId);
        return cloned is null ? NotFound() : Ok(cloned);
    }

    [HttpDelete("decks/{deckId:guid}")]
    public async Task<IActionResult> DeleteDeck(Guid deckId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var ok = await _vocab.DeleteDeckAsync(userId, deckId);
        return ok ? NoContent() : NotFound();
    }
}
