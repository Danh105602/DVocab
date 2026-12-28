namespace DVocab.Domain.Enums;

public enum DeckVisibility
{
    Official = 0,
    Public = 1,
    Private = 2,
    GroupShared = 3
}

public enum WordMasteryState
{
    New = 0,
    Learning = 1,
    Reviewing = 2,
    Mastered = 3
}

public enum StudyModeType
{
    Learn = 0,
    CardFlip = 1,
    PairMatch = 2,
    Quiz = 3,
    SrsReview = 4,
    Listening = 5,
    Writing = 6,
    Speaking = 7,
    Reading = 8,
    Exam = 9
}

public enum ExamSkillSection
{
    Vocabulary = 0,
    Listening = 1,
    Reading = 2,
    Writing = 3
}

public enum GroupRole
{
    Owner = 0,
    Admin = 1,
    Member = 2
}
