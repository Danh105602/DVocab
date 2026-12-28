using DVocab.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace DVocab.Infrastructure.Persistence;

public class DVocabDbContext : DbContext
{
    public DVocabDbContext(DbContextOptions<DVocabDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Language> Languages => Set<Language>();
    public DbSet<VocabularyDeck> VocabularyDecks => Set<VocabularyDeck>();
    public DbSet<VocabularyItem> VocabularyItems => Set<VocabularyItem>();
    public DbSet<UserWordProgress> UserWordProgresses => Set<UserWordProgress>();
    public DbSet<DailyActivityLog> DailyActivityLogs => Set<DailyActivityLog>();
    public DbSet<StudySessionLog> StudySessionLogs => Set<StudySessionLog>();
    public DbSet<ReadingPassage> ReadingPassages => Set<ReadingPassage>();
    public DbSet<Exam> Exams => Set<Exam>();
    public DbSet<ExamQuestion> ExamQuestions => Set<ExamQuestion>();
    public DbSet<ExamAttempt> ExamAttempts => Set<ExamAttempt>();
    public DbSet<StudyGroup> StudyGroups => Set<StudyGroup>();
    public DbSet<StudyGroupMember> StudyGroupMembers => Set<StudyGroupMember>();
    public DbSet<GroupMessage> GroupMessages => Set<GroupMessage>();
    public DbSet<GroupSharedDeck> GroupSharedDecks => Set<GroupSharedDeck>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Language>(e =>
        {
            e.HasKey(x => x.Code);
            e.Property(x => x.Code).HasMaxLength(10);
            e.Property(x => x.Name).HasMaxLength(64);
            e.Property(x => x.NativeName).HasMaxLength(64);
            e.Property(x => x.Bcp47).HasMaxLength(16);
        });

        modelBuilder.Entity<User>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.Username).IsUnique();
            e.HasIndex(x => x.Email).IsUnique();
            e.Property(x => x.Username).HasMaxLength(50);
            e.Property(x => x.Email).HasMaxLength(120);
            e.Property(x => x.DisplayName).HasMaxLength(80);
            e.Property(x => x.ActiveLanguageCode).HasMaxLength(10);
        });

        modelBuilder.Entity<VocabularyDeck>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.Title).HasMaxLength(160);
            e.Property(x => x.LanguageCode).HasMaxLength(10);
            e.HasOne(x => x.Language)
                .WithMany()
                .HasForeignKey(x => x.LanguageCode)
                .OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.Author)
                .WithMany(u => u.CreatedDecks)
                .HasForeignKey(x => x.AuthorId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<VocabularyItem>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => new { x.DeckId, x.OrderIndex });
            e.Property(x => x.Word).HasMaxLength(160);
            e.Property(x => x.Phonetic).HasMaxLength(200);
            e.HasOne(x => x.Deck)
                .WithMany(d => d.Items)
                .HasForeignKey(x => x.DeckId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<UserWordProgress>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => new { x.UserId, x.VocabularyItemId }).IsUnique();
            e.HasOne(x => x.User)
                .WithMany(u => u.WordProgresses)
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.NoAction);
            e.HasOne(x => x.VocabularyItem)
                .WithMany(v => v.Progresses)
                .HasForeignKey(x => x.VocabularyItemId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<DailyActivityLog>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => new { x.UserId, x.ActivityDate }).IsUnique();
            e.HasOne(x => x.User)
                .WithMany(u => u.ActivityLogs)
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<StudySessionLog>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasOne(x => x.User)
                .WithMany()
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ReadingPassage>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.LanguageCode).HasMaxLength(10);
            e.HasOne(x => x.Language)
                .WithMany()
                .HasForeignKey(x => x.LanguageCode)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<Exam>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.LanguageCode).HasMaxLength(10);
            e.HasOne(x => x.Language)
                .WithMany()
                .HasForeignKey(x => x.LanguageCode)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<ExamQuestion>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasOne(x => x.Exam)
                .WithMany(ex => ex.Questions)
                .HasForeignKey(x => x.ExamId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ExamAttempt>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasOne(x => x.Exam)
                .WithMany(ex => ex.Attempts)
                .HasForeignKey(x => x.ExamId)
                .OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.User)
                .WithMany(u => u.ExamAttempts)
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.NoAction);
        });

        modelBuilder.Entity<StudyGroup>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.InviteCode).IsUnique();
            e.Property(x => x.LanguageCode).HasMaxLength(10);
            e.HasOne(x => x.Language)
                .WithMany()
                .HasForeignKey(x => x.LanguageCode)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<StudyGroupMember>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => new { x.StudyGroupId, x.UserId }).IsUnique();
            e.HasOne(x => x.StudyGroup)
                .WithMany(g => g.Members)
                .HasForeignKey(x => x.StudyGroupId)
                .OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.User)
                .WithMany(u => u.GroupMemberships)
                .HasForeignKey(x => x.UserId)
                .OnDelete(DeleteBehavior.NoAction);
        });

        modelBuilder.Entity<GroupMessage>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasOne(x => x.StudyGroup)
                .WithMany(g => g.Messages)
                .HasForeignKey(x => x.StudyGroupId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<GroupSharedDeck>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => new { x.StudyGroupId, x.VocabularyDeckId }).IsUnique();
            e.HasOne(x => x.StudyGroup)
                .WithMany(g => g.SharedDecks)
                .HasForeignKey(x => x.StudyGroupId)
                .OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.VocabularyDeck)
                .WithMany()
                .HasForeignKey(x => x.VocabularyDeckId)
                .OnDelete(DeleteBehavior.NoAction);
        });
    }
}
