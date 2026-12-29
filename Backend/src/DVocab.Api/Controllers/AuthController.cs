using System.Net.Http.Headers;
using System.Security.Claims;
using System.Text;
using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DVocab.Api.Controllers;

[Route("api/auth")]
public class AuthController : ApiControllerBase
{
    private readonly IAuthService _auth;
    private readonly IConfiguration _config;
    private readonly IHttpClientFactory _httpClientFactory;

    public AuthController(
        IAuthService auth,
        IConfiguration config,
        IHttpClientFactory httpClientFactory)
    {
        _auth = auth;
        _config = config;
        _httpClientFactory = httpClientFactory;
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register([FromBody] RegisterRequest request)
    {
        try
        {
            return Ok(await _auth.RegisterAsync(request));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login([FromBody] LoginRequest request)
    {
        try
        {
            return Ok(await _auth.LoginAsync(request));
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(new { message = ex.Message });
        }
    }

    [HttpPost("quick-login")]
    public async Task<ActionResult<AuthResponse>> QuickLogin([FromBody] QuickLoginRequest? request)
    {
        try
        {
            return Ok(await _auth.QuickLoginAsync(request ?? new QuickLoginRequest("demo")));
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpGet("me")]
    public async Task<ActionResult<UserProfileDto>> Me()
    {
        var claim = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirstValue("sub");
        var isAuthenticated = Guid.TryParse(claim, out _);
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _auth.GetProfileAsync(userId, isGuestDemo: !isAuthenticated));
    }

    [HttpPut("profile")]
    public async Task<ActionResult<UserProfileDto>> UpdateProfile([FromBody] UpdateProfileRequest request)
    {
        var userId = await ResolveUserIdAsync(_auth);
        return Ok(await _auth.UpdateProfileAsync(userId, request));
    }

    [HttpPost("change-password")]
    public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest request)
    {
        try
        {
            var userId = await ResolveUserIdAsync(_auth);
            await _auth.ChangePasswordAsync(userId, request);
            return Ok(new { message = "Đã cập nhật mật khẩu thành công!" });
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(new { message = ex.Message });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    /// <summary>
    /// Lists supported OAuth providers (Google, Facebook, GitHub) and whether keys are configured.
    /// </summary>
    [HttpGet("providers")]
    public ActionResult<List<OAuthProviderStatusDto>> GetProviders()
    {
        var baseUrl = $"{Request.Scheme}://{Request.Host}";
        return Ok(new List<OAuthProviderStatusDto>
        {
            new("google", "Google", IsConfigured("OAuth:Google:ClientId", "OAuth:Google:ClientSecret"), $"{baseUrl}/api/auth/oauth/google/callback"),
            new("facebook", "Facebook", IsConfigured("OAuth:Facebook:AppId", "OAuth:Facebook:AppSecret"), $"{baseUrl}/api/auth/oauth/facebook/callback"),
            new("github", "GitHub", IsConfigured("OAuth:GitHub:ClientId", "OAuth:GitHub:ClientSecret"), $"{baseUrl}/api/auth/oauth/github/callback")
        });
    }

    /// <summary>
    /// Starts standard OAuth 2.0 Authorization Code flow for Google, Facebook, or GitHub.
    /// </summary>
    [HttpGet("oauth/{provider}/start")]
    public IActionResult StartOAuth(string provider, [FromQuery] string? returnUrl = null)
    {
        provider = provider.Trim().ToLowerInvariant();
        var safeReturn = SanitizeReturnUrl(returnUrl);
        var callbackUrl = $"{Request.Scheme}://{Request.Host}/api/auth/oauth/{provider}/callback";
        var state = Convert.ToBase64String(Encoding.UTF8.GetBytes(JsonSerializer.Serialize(new { returnUrl = safeReturn, nonce = Guid.NewGuid().ToString("N") })));

        if (provider == "google")
        {
            if (!IsConfigured("OAuth:Google:ClientId", "OAuth:Google:ClientSecret"))
                return Redirect($"{safeReturn}?authError=not_configured&provider=google");

            var clientId = _config["OAuth:Google:ClientId"]!;
            var url = "https://accounts.google.com/o/oauth2/v2/auth"
                + $"?client_id={Uri.EscapeDataString(clientId)}"
                + $"&redirect_uri={Uri.EscapeDataString(callbackUrl)}"
                + "&response_type=code"
                + "&scope=openid%20email%20profile"
                + "&access_type=offline&prompt=select_account"
                + $"&state={Uri.EscapeDataString(state)}";
            return Redirect(url);
        }

        if (provider == "facebook")
        {
            if (!IsConfigured("OAuth:Facebook:AppId", "OAuth:Facebook:AppSecret"))
                return Redirect($"{safeReturn}?authError=not_configured&provider=facebook");

            var appId = _config["OAuth:Facebook:AppId"]!;
            var url = "https://www.facebook.com/v20.0/dialog/oauth"
                + $"?client_id={Uri.EscapeDataString(appId)}"
                + $"&redirect_uri={Uri.EscapeDataString(callbackUrl)}"
                + "&response_type=code"
                + "&scope=email,public_profile"
                + $"&state={Uri.EscapeDataString(state)}";
            return Redirect(url);
        }

        if (provider == "github")
        {
            if (!IsConfigured("OAuth:GitHub:ClientId", "OAuth:GitHub:ClientSecret"))
                return Redirect($"{safeReturn}?authError=not_configured&provider=github");

            var clientId = _config["OAuth:GitHub:ClientId"]!;
            var url = "https://github.com/login/oauth/authorize"
                + $"?client_id={Uri.EscapeDataString(clientId)}"
                + $"&redirect_uri={Uri.EscapeDataString(callbackUrl)}"
                + "&scope=read:user%20user:email"
                + $"&state={Uri.EscapeDataString(state)}";
            return Redirect(url);
        }

        return BadRequest(new { message = "Nhà cung cấp OAuth không được hỗ trợ." });
    }

    [HttpGet("oauth/{provider}/callback")]
    public async Task<IActionResult> OAuthCallback(
        string provider,
        [FromQuery] string? code,
        [FromQuery] string? state,
        [FromQuery] string? error)
    {
        provider = provider.Trim().ToLowerInvariant();
        var returnUrl = ExtractReturnUrlFromState(state);

        if (!string.IsNullOrWhiteSpace(error) || string.IsNullOrWhiteSpace(code))
            return Redirect($"{returnUrl}?authError=cancelled&provider={Uri.EscapeDataString(provider)}");

        var callbackUrl = $"{Request.Scheme}://{Request.Host}/api/auth/oauth/{provider}/callback";

        try
        {
            var externalUser = provider switch
            {
                "google" => await ExchangeGoogleAsync(code, callbackUrl),
                "facebook" => await ExchangeFacebookAsync(code, callbackUrl),
                "github" => await ExchangeGitHubAsync(code, callbackUrl),
                _ => throw new InvalidOperationException("Unsupported provider")
            };

            var authResult = await _auth.LoginOrRegisterExternalAsync(externalUser);
            // Pass JWT in URL fragment (#) so it stays client-side and never hits server logs
            return Redirect($"{returnUrl}#oauth_token={Uri.EscapeDataString(authResult.Token)}&provider={Uri.EscapeDataString(provider)}");
        }
        catch (Exception)
        {
            return Redirect($"{returnUrl}?authError=oauth_failed&provider={Uri.EscapeDataString(provider)}");
        }
    }

    private async Task<ExternalAuthUserInfo> ExchangeGoogleAsync(string code, string callbackUrl)
    {
        var client = _httpClientFactory.CreateClient("OAuth");
        var form = new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["code"] = code,
            ["client_id"] = _config["OAuth:Google:ClientId"]!,
            ["client_secret"] = _config["OAuth:Google:ClientSecret"]!,
            ["redirect_uri"] = callbackUrl,
            ["grant_type"] = "authorization_code"
        });

        using var tokenRes = await client.PostAsync("https://oauth2.googleapis.com/token", form);
        tokenRes.EnsureSuccessStatusCode();
        using var tokenDoc = JsonDocument.Parse(await tokenRes.Content.ReadAsStringAsync());
        var accessToken = tokenDoc.RootElement.GetProperty("access_token").GetString()!;

        using var userReq = new HttpRequestMessage(HttpMethod.Get, "https://www.googleapis.com/oauth2/v3/userinfo");
        userReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
        using var userRes = await client.SendAsync(userReq);
        userRes.EnsureSuccessStatusCode();
        using var userDoc = JsonDocument.Parse(await userRes.Content.ReadAsStringAsync());
        var root = userDoc.RootElement;

        return new ExternalAuthUserInfo(
            "google",
            root.GetProperty("sub").GetString()!,
            root.TryGetProperty("email", out var em) ? em.GetString() ?? "" : "",
            root.TryGetProperty("name", out var nm) ? nm.GetString() ?? "Google User" : "Google User",
            root.TryGetProperty("picture", out var pic) ? pic.GetString() : null);
    }

    private async Task<ExternalAuthUserInfo> ExchangeFacebookAsync(string code, string callbackUrl)
    {
        var client = _httpClientFactory.CreateClient("OAuth");
        var appId = _config["OAuth:Facebook:AppId"]!;
        var appSecret = _config["OAuth:Facebook:AppSecret"]!;

        var tokenUrl = "https://graph.facebook.com/v20.0/oauth/access_token"
            + $"?client_id={Uri.EscapeDataString(appId)}"
            + $"&redirect_uri={Uri.EscapeDataString(callbackUrl)}"
            + $"&client_secret={Uri.EscapeDataString(appSecret)}"
            + $"&code={Uri.EscapeDataString(code)}";

        using var tokenRes = await client.GetAsync(tokenUrl);
        tokenRes.EnsureSuccessStatusCode();
        using var tokenDoc = JsonDocument.Parse(await tokenRes.Content.ReadAsStringAsync());
        var accessToken = tokenDoc.RootElement.GetProperty("access_token").GetString()!;

        var profileUrl = $"https://graph.facebook.com/me?fields=id,name,email,picture.type(large)&access_token={Uri.EscapeDataString(accessToken)}";
        using var userRes = await client.GetAsync(profileUrl);
        userRes.EnsureSuccessStatusCode();
        using var userDoc = JsonDocument.Parse(await userRes.Content.ReadAsStringAsync());
        var root = userDoc.RootElement;

        string? avatar = null;
        if (root.TryGetProperty("picture", out var pic) &&
            pic.TryGetProperty("data", out var data) &&
            data.TryGetProperty("url", out var urlEl))
        {
            avatar = urlEl.GetString();
        }

        return new ExternalAuthUserInfo(
            "facebook",
            root.GetProperty("id").GetString()!,
            root.TryGetProperty("email", out var em) ? em.GetString() ?? "" : "",
            root.TryGetProperty("name", out var nm) ? nm.GetString() ?? "Facebook User" : "Facebook User",
            avatar);
    }

    private async Task<ExternalAuthUserInfo> ExchangeGitHubAsync(string code, string callbackUrl)
    {
        var client = _httpClientFactory.CreateClient("OAuth");
        using var tokenReq = new HttpRequestMessage(HttpMethod.Post, "https://github.com/login/oauth/access_token");
        tokenReq.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        tokenReq.Content = new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["client_id"] = _config["OAuth:GitHub:ClientId"]!,
            ["client_secret"] = _config["OAuth:GitHub:ClientSecret"]!,
            ["code"] = code,
            ["redirect_uri"] = callbackUrl
        });

        using var tokenRes = await client.SendAsync(tokenReq);
        tokenRes.EnsureSuccessStatusCode();
        using var tokenDoc = JsonDocument.Parse(await tokenRes.Content.ReadAsStringAsync());
        var accessToken = tokenDoc.RootElement.GetProperty("access_token").GetString()!;

        using var userReq = new HttpRequestMessage(HttpMethod.Get, "https://api.github.com/user");
        userReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
        userReq.Headers.UserAgent.ParseAdd("DVocab/1.0");
        using var userRes = await client.SendAsync(userReq);
        userRes.EnsureSuccessStatusCode();
        using var userDoc = JsonDocument.Parse(await userRes.Content.ReadAsStringAsync());
        var root = userDoc.RootElement;

        var email = root.TryGetProperty("email", out var em) ? em.GetString() ?? "" : "";
        if (string.IsNullOrWhiteSpace(email))
        {
            using var emailReq = new HttpRequestMessage(HttpMethod.Get, "https://api.github.com/user/emails");
            emailReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
            emailReq.Headers.UserAgent.ParseAdd("DVocab/1.0");
            using var emailRes = await client.SendAsync(emailReq);
            if (emailRes.IsSuccessStatusCode)
            {
                using var emailDoc = JsonDocument.Parse(await emailRes.Content.ReadAsStringAsync());
                foreach (var item in emailDoc.RootElement.EnumerateArray())
                {
                    if (item.TryGetProperty("primary", out var pr) && pr.GetBoolean())
                    {
                        email = item.GetProperty("email").GetString() ?? "";
                        break;
                    }
                }
            }
        }

        var display = root.TryGetProperty("name", out var nm) && !string.IsNullOrWhiteSpace(nm.GetString())
            ? nm.GetString()!
            : root.GetProperty("login").GetString() ?? "GitHub User";

        return new ExternalAuthUserInfo(
            "github",
            root.GetProperty("id").GetInt64().ToString(),
            email,
            display,
            root.TryGetProperty("avatar_url", out var av) ? av.GetString() : null);
    }

    private bool IsConfigured(string idKey, string secretKey)
    {
        var id = _config[idKey];
        var secret = _config[secretKey];
        return !string.IsNullOrWhiteSpace(id) && !id.StartsWith("YOUR_")
            && !string.IsNullOrWhiteSpace(secret) && !secret.StartsWith("YOUR_");
    }

    private string SanitizeReturnUrl(string? url)
    {
        if (!string.IsNullOrWhiteSpace(url) && Uri.TryCreate(url, UriKind.Absolute, out var uri))
        {
            var host = uri.Host.ToLowerInvariant();
            if (host is "localhost" or "127.0.0.1" or "dvocab.vn"
                || host.EndsWith(".dvocab.vn")
                || host.EndsWith(".id.vn")
                || host.EndsWith(".onrender.com")
                || host.EndsWith(".vercel.app")
                || host.EndsWith(".pages.dev")
                || host.EndsWith(".dpdns.org")
                || host.EndsWith(".is-a.dev"))
            {
                return $"{uri.Scheme}://{uri.Authority}{uri.AbsolutePath}";
            }
        }
        return _config["FrontendUrl"] ?? "http://localhost:3001";
    }

    private string ExtractReturnUrlFromState(string? state)
    {
        try
        {
            if (!string.IsNullOrWhiteSpace(state))
            {
                var json = Encoding.UTF8.GetString(Convert.FromBase64String(state));
                using var doc = JsonDocument.Parse(json);
                if (doc.RootElement.TryGetProperty("returnUrl", out var r))
                    return SanitizeReturnUrl(r.GetString());
            }
        }
        catch { }
        return _config["FrontendUrl"] ?? "http://localhost:3001";
    }
}
