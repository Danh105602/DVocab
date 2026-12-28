using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.SignalR;

namespace DVocab.Api.Hubs;

public class StudyGroupHub : Hub
{
    private readonly IStudyGroupService _groups;
    private readonly IAuthService _auth;

    public StudyGroupHub(IStudyGroupService groups, IAuthService auth)
    {
        _groups = groups;
        _auth = auth;
    }

    public async Task JoinGroupRoom(string groupId)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, $"group-{groupId}");
    }

    public async Task LeaveGroupRoom(string groupId)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"group-{groupId}");
    }

    public async Task SendGroupMessage(string groupId, string content, Guid? userId = null, Guid? sharedDeckId = null)
    {
        if (!Guid.TryParse(groupId, out var gid) || string.IsNullOrWhiteSpace(content)) return;
        var uid = userId ?? await _auth.GetOrCreateDemoUserIdAsync();
        var saved = await _groups.PostMessageAsync(uid, gid, new SendGroupMessageRequest(content, sharedDeckId));
        await Clients.Group($"group-{groupId}").SendAsync("ReceiveGroupMessage", saved);
    }
}
