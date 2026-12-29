using System.Collections.Concurrent;
using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.SignalR;

namespace DVocab.Api.Hubs;

public record GroupPresenceUser(string ConnectionId, string DisplayName, bool IsFocusing, string FocusTopic);

public class StudyGroupHub : Hub
{
    private readonly IStudyGroupService _groups;
    private readonly IAuthService _auth;

    private static readonly ConcurrentDictionary<string, ConcurrentDictionary<string, GroupPresenceUser>> RoomPresence = new();
    private static readonly ConcurrentDictionary<string, string> ConnectionToGroup = new();

    public StudyGroupHub(IStudyGroupService groups, IAuthService auth)
    {
        _groups = groups;
        _auth = auth;
    }

    public async Task JoinGroupRoom(string groupId, string? displayName = null)
    {
        if (ConnectionToGroup.TryGetValue(Context.ConnectionId, out var prevGroup) && prevGroup != groupId)
        {
            await LeaveGroupRoom(prevGroup);
        }

        await Groups.AddToGroupAsync(Context.ConnectionId, $"group-{groupId}");
        ConnectionToGroup[Context.ConnectionId] = groupId;

        var room = RoomPresence.GetOrAdd(groupId, _ => new ConcurrentDictionary<string, GroupPresenceUser>());
        room[Context.ConnectionId] = new GroupPresenceUser(
            Context.ConnectionId,
            string.IsNullOrWhiteSpace(displayName) ? "Học viên DVocab" : displayName.Trim(),
            false,
            "");

        await BroadcastPresenceAsync(groupId);
    }

    public async Task LeaveGroupRoom(string groupId)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"group-{groupId}");
        if (RoomPresence.TryGetValue(groupId, out var room))
        {
            room.TryRemove(Context.ConnectionId, out _);
            await BroadcastPresenceAsync(groupId);
        }
        ConnectionToGroup.TryRemove(Context.ConnectionId, out _);
    }

    public async Task UpdateFocusStatus(string groupId, string displayName, bool isFocusing, string? focusTopic = null)
    {
        var room = RoomPresence.GetOrAdd(groupId, _ => new ConcurrentDictionary<string, GroupPresenceUser>());
        room[Context.ConnectionId] = new GroupPresenceUser(
            Context.ConnectionId,
            string.IsNullOrWhiteSpace(displayName) ? "Học viên DVocab" : displayName.Trim(),
            isFocusing,
            focusTopic?.Trim() ?? "");

        await BroadcastPresenceAsync(groupId);
    }

    public async Task SendTyping(string groupId, string displayName)
    {
        await Clients.OthersInGroup($"group-{groupId}").SendAsync("UserTyping", new
        {
            groupId,
            displayName = string.IsNullOrWhiteSpace(displayName) ? "Thành viên" : displayName
        });
    }

    public async Task SendReaction(string groupId, string messageId, string emoji)
    {
        await Clients.Group($"group-{groupId}").SendAsync("ReactionUpdated", new
        {
            groupId,
            messageId,
            emoji
        });
    }

    public async Task BroadcastBattleScore(string groupId, string battleId, string displayName, int scorePoints, int correctCount)
    {
        await Clients.Group($"group-{groupId}").SendAsync("BattleScoreUpdated", new
        {
            groupId,
            battleId,
            displayName = string.IsNullOrWhiteSpace(displayName) ? "Học viên" : displayName,
            scorePoints,
            correctCount
        });
    }

    public async Task SendGroupMessage(string groupId, string content, Guid? userId = null, Guid? sharedDeckId = null)
    {
        if (!Guid.TryParse(groupId, out var gid) || string.IsNullOrWhiteSpace(content)) return;
        var uid = userId ?? await _auth.GetOrCreateDemoUserIdAsync();
        var saved = await _groups.PostMessageAsync(uid, gid, new SendGroupMessageRequest(content, sharedDeckId));
        await Clients.Group($"group-{groupId}").SendAsync("ReceiveGroupMessage", saved);
    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        if (ConnectionToGroup.TryRemove(Context.ConnectionId, out var gid) &&
            RoomPresence.TryGetValue(gid, out var room))
        {
            room.TryRemove(Context.ConnectionId, out _);
            await BroadcastPresenceAsync(gid);
        }
        await base.OnDisconnectedAsync(exception);
    }

    private Task BroadcastPresenceAsync(string groupId)
    {
        var users = RoomPresence.TryGetValue(groupId, out var room)
            ? room.Values.ToList()
            : new List<GroupPresenceUser>();
        return Clients.Group($"group-{groupId}").SendAsync("PresenceUpdated", new
        {
            groupId,
            onlineCount = users.Count,
            users
        });
    }
}
