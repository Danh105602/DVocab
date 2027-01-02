using System.Text;
using System.Text.Json.Serialization;
using DVocab.Api.Hubs;
using DVocab.Infrastructure;
using DVocab.Infrastructure.Persistence;
using DVocab.Infrastructure.Persistence.SeedData;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddInfrastructure(builder.Configuration);

builder.Services.AddControllers()
    .AddJsonOptions(opts =>
    {
        opts.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

builder.Services.AddSignalR();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "DVocab Multilingual Learning API",
        Version = "v1",
        Description = "ASP.NET Core 10 Web API for English, Korean, Chinese, and German learning with SRS SM-2, Streaks, Azure AI Speech, OpenAI Tutor, Exams & SignalR Study Groups."
    });
});

var jwtKey = builder.Configuration["Jwt:Key"] ?? "DVocab_Super_Secret_Development_Key_2026_Change_In_Prod!";
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"] ?? "DVocab.Api",
            ValidAudience = builder.Configuration["Jwt:Audience"] ?? "DVocab.Frontend",
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
        };
    });

var extraOrigins = (Environment.GetEnvironmentVariable("ALLOWED_ORIGINS") ?? "")
    .Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
    .ToHashSet(StringComparer.OrdinalIgnoreCase);

builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy.SetIsOriginAllowed(origin =>
            {
                if (string.IsNullOrWhiteSpace(origin)) return false;
                if (extraOrigins.Contains(origin)) return true;
                if (!Uri.TryCreate(origin, UriKind.Absolute, out var uri)) return false;
                var host = uri.Host.ToLowerInvariant();
                return host is "localhost" or "127.0.0.1" or "dvocab.vn"
                    || host.EndsWith(".dvocab.vn")
                    || host.EndsWith(".id.vn")
                    || host.EndsWith(".onrender.com")
                    || host.EndsWith(".vercel.app")
                    || host.EndsWith(".pages.dev")
                    || host.EndsWith(".dpdns.org")
                    || host.EndsWith(".is-a.dev");
            })
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

var app = builder.Build();

// Trust reverse proxy headers (Render HTTPS load balancer) so OAuth redirect_uri uses https://
var fwdOptions = new ForwardedHeadersOptions
{
    ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto
};
fwdOptions.KnownNetworks.Clear();
fwdOptions.KnownProxies.Clear();
app.UseForwardedHeaders(fwdOptions);

// Seed core schema & 24 decks fast (<2s) so cloud health checks bind $PORT immediately
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<DVocabDbContext>();
    await DbSeeder.SeedAsync(db, includeBulkPacks: false);
}

// Import remaining 21,300+ vocabulary words asynchronously after server starts listening
app.Lifetime.ApplicationStarted.Register(() =>
{
    _ = Task.Run(async () =>
    {
        try
        {
            using var scope = app.Services.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<DVocabDbContext>();
            var logger = scope.ServiceProvider.GetRequiredService<ILogger<Program>>();
            logger.LogInformation("Checking & importing full 4-language vocabulary packs...");
            await JsonPackLoader.ImportJsonPacksAsync(db);
            logger.LogInformation("Vocabulary packs ready.");
            await ExamCatalog.ExpandOfficialExamsToFullLengthAsync(db);
            logger.LogInformation("Full-length international mock exams ready.");
        }
        catch (Exception ex)
        {
            app.Logger.LogError(ex, "Background vocabulary pack import failed.");
        }
    });
});

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("FrontendPolicy");
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.MapHub<StudyGroupHub>("/hubs/study-group");
app.MapGet("/api/health", () => Results.Ok(new
{
    status = "healthy",
    service = "DVocab.Api",
    timestampUtc = DateTime.UtcNow
}));

app.Run();
