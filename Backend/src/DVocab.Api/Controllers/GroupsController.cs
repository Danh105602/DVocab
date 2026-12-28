using DVocab.Api.Hubs;
using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;

namespace DVocab.Api.Controllers;

[Route("api/groups")]
public class GroupsController : ApiControllerBase
{
    private readonly IStudyGroupService _groups;
    private readonly IAuthService _auth;
    private readonly IHubContext<StudyGroupHub> _hub;

    public GroupsController(
        IStudyGroupService groups,
        IAuthService auth,
        IHubContext<StudyGroupHub> hub)
    {
        _groups = groups;
        _auth = auth;
        _hub = hub;
    }

    [HttpGet]
    public async Task<ActionResult<List<StudyGroupSummaryDto>>> GetGroups([FromQuery] string? language = null)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _groups.GetGroupsAsync(userId, language));
    }

    [HttpGet("{groupId:guid}")]
    public async Task<ActionResult<StudyGroupDetailDto>> GetGroupDetail(Guid groupId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var detail = await _groups.GetGroupDetailAsync(userId, groupId);
        return detail is null ? NotFound() : Ok(detail);
    }

    [HttpPost]
    public async Task<ActionResult<StudyGroupDetailDto>> CreateGroup([FromBody] CreateGroupRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var created = await _groups.CreateGroupAsync(userId, request);
        return CreatedAtAction(nameof(GetGroupDetail), new { groupId = created.Summary.Id }, created);
    }

    [HttpPost("{groupId:guid}/join")]
    public async Task<ActionResult<StudyGroupDetailDto>> JoinGroup(Guid groupId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var joined = await _groups.JoinGroupAsync(userId, groupId);
        return joined is null ? NotFound() : Ok(joined);
    }

    [HttpPost("join-code/{inviteCode}")]
    public async Task<ActionResult<StudyGroupDetailDto>> JoinByCode(string inviteCode)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var joined = await _groups.JoinByInviteCodeAsync(userId, inviteCode);
        return joined is null ? NotFound(new { message = "Mã mời nhóm không hợp lệ." }) : Ok(joined);
    }

    [HttpPost("{groupId:guid}/messages")]
    public async Task<ActionResult<GroupMessageDto>> PostMessage(Guid groupId, [FromBody] SendGroupMessageRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var msg = await _groups.PostMessageAsync(userId, groupId, request);
        await _hub.Clients.Group($"group-{groupId}").SendAsync("ReceiveGroupMessage", msg);
        return Ok(msg);
    }

    [HttpPost("{groupId:guid}/share-deck")]
    public async Task<IActionResult> ShareDeck(Guid groupId, [FromBody] ShareDeckToGroupRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var ok = await _groups.ShareDeckAsync(userId, groupId, request.DeckId);
        return ok ? Ok(new { shared = true }) : NotFound();
    }
}
