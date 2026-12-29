using DVocab.Application.Interfaces;
using DVocab.Infrastructure.Persistence;
using DVocab.Infrastructure.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace DVocab.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var databaseUrl = Environment.GetEnvironmentVariable("DATABASE_URL");
        var provider = configuration["DatabaseProvider"];
        var defaultConn = configuration.GetConnectionString("DefaultConnection")
            ?? "Server=(localdb)\\MSSQLLocalDB;Database=DVocabDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True";

        services.AddDbContext<DVocabDbContext>(options =>
        {
            if (!string.IsNullOrWhiteSpace(databaseUrl))
            {
                var npgsqlConn = ConvertPostgresUrlToConnectionString(databaseUrl);
                options.UseNpgsql(npgsqlConn);
            }
            else if (string.Equals(provider, "Postgres", StringComparison.OrdinalIgnoreCase)
                     || defaultConn.StartsWith("postgres://", StringComparison.OrdinalIgnoreCase)
                     || defaultConn.StartsWith("postgresql://", StringComparison.OrdinalIgnoreCase)
                     || defaultConn.Contains("Host=", StringComparison.OrdinalIgnoreCase))
            {
                var npgsqlConn = defaultConn.StartsWith("postgres", StringComparison.OrdinalIgnoreCase)
                    ? ConvertPostgresUrlToConnectionString(defaultConn)
                    : defaultConn;
                options.UseNpgsql(npgsqlConn);
            }
            else if (string.Equals(provider, "Sqlite", StringComparison.OrdinalIgnoreCase)
                     || defaultConn.StartsWith("Data Source=", StringComparison.OrdinalIgnoreCase))
            {
                options.UseSqlite(defaultConn);
            }
            else
            {
                options.UseSqlServer(defaultConn);
            }
        });

        services.AddHttpClient("AzureSpeech", c => c.Timeout = TimeSpan.FromSeconds(25));
        services.AddHttpClient("OpenAI", c => c.Timeout = TimeSpan.FromSeconds(30));
        services.AddHttpClient("OAuth", c => c.Timeout = TimeSpan.FromSeconds(20));

        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IVocabularyService, VocabularyService>();
        services.AddScoped<ISrsAndStreakService, SrsAndStreakService>();
        services.AddScoped<ISpeechService, AzureSpeechService>();
        services.AddScoped<IAiTutorService, OpenAiTutorService>();
        services.AddScoped<IReadingAndExamService, ReadingAndExamService>();
        services.AddScoped<IStudyGroupService, StudyGroupService>();
        services.AddScoped<IAiStudioService, AiStudioService>();

        return services;
    }

    private static string ConvertPostgresUrlToConnectionString(string url)
    {
        if (!url.StartsWith("postgres://", StringComparison.OrdinalIgnoreCase) &&
            !url.StartsWith("postgresql://", StringComparison.OrdinalIgnoreCase))
        {
            return url;
        }

        var uri = new Uri(url);
        var userInfo = uri.UserInfo.Split(':', 2);
        var user = Uri.UnescapeDataString(userInfo[0]);
        var pass = userInfo.Length > 1 ? Uri.UnescapeDataString(userInfo[1]) : string.Empty;
        var dbName = uri.AbsolutePath.TrimStart('/');
        var port = uri.Port > 0 ? uri.Port : 5432;

        var requireSsl = uri.Query.Contains("sslmode=require", StringComparison.OrdinalIgnoreCase);
        var sslMode = requireSsl ? "Require" : "Prefer";
        return $"Host={uri.Host};Port={port};Database={dbName};Username={user};Password={pass};SSL Mode={sslMode};Trust Server Certificate=true";
    }
}
