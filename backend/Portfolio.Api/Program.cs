using Portfolio.Api.Repositories;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddHealthChecks();

// Phase 1: Static JSON repository.
// Phase 2: Swap to AddScoped<IPortfolioRepository, SqlPortfolioRepository>() with EF Core + SQL Server.
builder.Services.AddSingleton<IPortfolioRepository, JsonPortfolioRepository>();

var allowedOrigins = builder.Configuration
    .GetSection("Cors:AllowedOrigins")
    .Get<string[]>() ?? ["http://localhost:4200"];

builder.Services.AddCors(options =>
{
    options.AddPolicy("PortfolioFrontend", policy =>
    {
        policy.WithOrigins(allowedOrigins)
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
// Behind Render / Azure reverse proxies, TLS is terminated at the edge.
// Only enable HTTPS redirection when explicitly configured.
else if (builder.Configuration.GetValue<bool>("EnableHttpsRedirection"))
{
    app.UseHttpsRedirection();
}

app.UseStaticFiles();
app.UseCors("PortfolioFrontend");
app.UseAuthorization();

app.MapHealthChecks("/health");
app.MapControllers();

app.Run();
