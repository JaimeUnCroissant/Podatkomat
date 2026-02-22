using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using PodatkomatBackEnd.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Poprawiony CORS - musi mieæ AllowCredentials()
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials(); // KLUCZOWE: Pozwala na przesy³anie ciasteczek
    });
});

// 2. Konfiguracja Autentykacji JWT z obs³ug¹ ciasteczek
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = "Podatkomat",
            ValidAudience = "Podatkomat",
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("TWOJ_BARDZO_DLUGI_I_BEZPIECZNY_KLUCZ_32_ZNAKI"))
        };

        // Instrukcja dla API, jak wyci¹gn¹æ token z ciasteczka zamiast z Headerów
        options.Events = new JwtBearerEvents
        {
            OnMessageReceived = context =>
            {
                context.Token = context.Request.Cookies["userToken"];
                return Task.CompletedTask;
            }
        };
    });

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = null;
    });

builder.Services.AddOpenApi();
builder.Services.AddDbContext<UserContext>();
builder.Services.AddScoped<PodatkomatBackEnd.Services.UserDataBaseServices>();

var app = builder.Build();

// 3. Kolejnoœæ Middleware jest krytyczna!
app.UseCors("ReactPolicy");

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

// Dodaj to przed UseAuthorization!
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();