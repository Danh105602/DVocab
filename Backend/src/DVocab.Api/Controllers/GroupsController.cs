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

    [HttpPost("{groupId:guid}/leave")]
    public async Task<IActionResult> LeaveGroup(Guid groupId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var left = await _groups.LeaveGroupAsync(userId, groupId);
        return left
            ? Ok(new { left = true })
            : BadRequest(new { message = "Bạn không thể rời nhóm khi là trưởng nhóm duy nhất." });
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

    [HttpPost("{groupId:guid}/checkin")]
    public async Task<ActionResult<GroupActionResultDto>> DailyCheckIn(Guid groupId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var res = await _groups.DailyCheckInAsync(userId, groupId);
        if (res.BroadcastMessage is not null)
            await _hub.Clients.Group($"group-{groupId}").SendAsync("ReceiveGroupMessage", res.BroadcastMessage);
        return Ok(res);
    }

    [HttpPost("{groupId:guid}/nudge/{targetUserId:guid}")]
    public async Task<ActionResult<GroupActionResultDto>> NudgeMember(Guid groupId, Guid targetUserId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var res = await _groups.NudgeMemberAsync(userId, groupId, targetUserId);
        if (res.BroadcastMessage is not null)
            await _hub.Clients.Group($"group-{groupId}").SendAsync("ReceiveGroupMessage", res.BroadcastMessage);
        return Ok(res);
    }

    [HttpPost("{groupId:guid}/pomodoro-complete")]
    public async Task<ActionResult<GroupActionResultDto>> CompletePomodoro(Guid groupId, [FromBody] PomodoroCompleteRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var res = await _groups.CompletePomodoroAsync(userId, groupId, request);
        if (res.BroadcastMessage is not null)
            await _hub.Clients.Group($"group-{groupId}").SendAsync("ReceiveGroupMessage", res.BroadcastMessage);
        return Ok(res);
    }

    [HttpPost("{groupId:guid}/quiz-challenge")]
    public async Task<ActionResult<GroupActionResultDto>> CreateQuizChallenge(Guid groupId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var res = await _groups.CreateQuizChallengeAsync(userId, groupId);
        if (res.BroadcastMessage is not null)
            await _hub.Clients.Group($"group-{groupId}").SendAsync("ReceiveGroupMessage", res.BroadcastMessage);
        return Ok(res);
    }

    [HttpPost("{groupId:guid}/quiz-answer")]
    public async Task<ActionResult<GroupQuizAnswerResultDto>> AnswerQuizChallenge(Guid groupId, [FromBody] GroupQuizAnswerRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var res = await _groups.AnswerQuizChallengeAsync(userId, groupId, request);
        return res is null ? NotFound() : Ok(res);
    }

    [HttpPost("{groupId:guid}/battle/start")]
    public async Task<ActionResult<LiveBattleStartResponse>> StartLiveBattle(Guid groupId)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var battle = await _groups.StartLiveBattleAsync(userId, groupId);
        if (battle is null) return BadRequest(new { message = "Chưa đủ từ vựng để tạo đấu trường." });
        await _hub.Clients.Group($"group-{groupId}").SendAsync("BattleStarted", battle);
        return Ok(battle);
    }

    [HttpPost("{groupId:guid}/battle/finish")]
    public async Task<ActionResult<GroupActionResultDto>> FinishLiveBattle(Guid groupId, [FromBody] LiveBattleFinishRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        var res = await _groups.FinishLiveBattleAsync(userId, groupId, request);
        if (res.BroadcastMessage is not null)
            await _hub.Clients.Group($"group-{groupId}").SendAsync("ReceiveGroupMessage", res.BroadcastMessage);
        return Ok(res);
    }
}
