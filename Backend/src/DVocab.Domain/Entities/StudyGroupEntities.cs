using DVocab.Domain.Enums;

namespace DVocab.Domain.Entities;

public class StudyGroup
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string LanguageCode { get; set; } = "en";
    public string TargetLevel { get; set; } = "B1";
    public string InviteCode { get; set; } = string.Empty;
    public Guid OwnerId { get; set; }
    public int MaxMembers { get; set; } = 50;
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;

    public Language? Language { get; set; }
    public ICollection<StudyGroupMember> Members { get; set; } = new List<StudyGroupMember>();
    public ICollection<GroupMessage> Messages { get; set; } = new List<GroupMessage>();
    public ICollection<GroupSharedDeck> SharedDecks { get; set; } = new List<GroupSharedDeck>();
}

public class StudyGroupMember
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid StudyGroupId { get; set; }
    public Guid UserId { get; set; }
    public GroupRole Role { get; set; } = GroupRole.Member;
    public int WeeklyXp { get; set; }
    public DateTime JoinedAtUtc { get; set; } = DateTime.UtcNow;

    public StudyGroup? StudyGroup { get; set; }
    public User? User { get; set; }
}

public class GroupMessage
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid StudyGroupId { get; set; }
    public Guid UserId { get; set; }
    public string SenderName { get; set; } = string.Empty;
    public string SenderAvatarColor { get; set; } = "#6366f1";
    public string Content { get; set; } = string.Empty;
    public Guid? SharedDeckId { get; set; }
    public DateTime SentAtUtc { get; set; } = DateTime.UtcNow;

    public StudyGroup? StudyGroup { get; set; }
}

public class GroupSharedDeck
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid StudyGroupId { get; set; }
    public Guid VocabularyDeckId { get; set; }
    public Guid SharedByUserId { get; set; }
    public DateTime SharedAtUtc { get; set; } = DateTime.UtcNow;

    public StudyGroup? StudyGroup { get; set; }
    public VocabularyDeck? VocabularyDeck { get; set; }
}
