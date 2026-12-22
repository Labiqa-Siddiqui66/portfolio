using System.Text.Json;
using Portfolio.Api.Models;

namespace Portfolio.Api.Repositories;

public sealed class JsonPortfolioRepository : IPortfolioRepository
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    private readonly string _dataFilePath;
    private readonly SemaphoreSlim _lock = new(1, 1);
    private PortfolioData? _cached;
    private DateTime _lastLoadedWriteTimeUtc;

    public JsonPortfolioRepository(IWebHostEnvironment environment)
    {
        _dataFilePath = Path.Combine(environment.ContentRootPath, "Data", "portfolio.json");
    }

    public async Task<PortfolioData> GetPortfolioAsync(CancellationToken cancellationToken = default)
    {
        var lastWriteTime = File.GetLastWriteTimeUtc(_dataFilePath);

        if (_cached is not null && lastWriteTime == _lastLoadedWriteTimeUtc)
        {
            return _cached;
        }

        await _lock.WaitAsync(cancellationToken);
        try
        {
            lastWriteTime = File.GetLastWriteTimeUtc(_dataFilePath);
            if (_cached is not null && lastWriteTime == _lastLoadedWriteTimeUtc)
            {
                return _cached;
            }

            await using var stream = File.OpenRead(_dataFilePath);
            var data = await JsonSerializer.DeserializeAsync<PortfolioData>(stream, JsonOptions, cancellationToken)
                       ?? new PortfolioData();

            _cached = data;
            _lastLoadedWriteTimeUtc = lastWriteTime;
            return _cached;
        }
        finally
        {
            _lock.Release();
        }
    }

    public async Task<IReadOnlyList<ProjectItem>> GetProjectsAsync(string? category = null, CancellationToken cancellationToken = default)
    {
        var portfolio = await GetPortfolioAsync(cancellationToken);
        if (string.IsNullOrWhiteSpace(category) || category.Equals("All", StringComparison.OrdinalIgnoreCase))
        {
            return portfolio.Projects;
        }

        return portfolio.Projects
            .Where(p => p.Category.Equals(category, StringComparison.OrdinalIgnoreCase))
            .ToList();
    }

    public async Task<IReadOnlyList<SkillCategory>> GetSkillCategoriesAsync(CancellationToken cancellationToken = default)
        => (await GetPortfolioAsync(cancellationToken)).SkillCategories;

    public async Task<IReadOnlyList<ExperienceItem>> GetExperienceAsync(CancellationToken cancellationToken = default)
        => (await GetPortfolioAsync(cancellationToken)).Experience;

    public async Task<IReadOnlyList<CertificationItem>> GetCertificationsAsync(CancellationToken cancellationToken = default)
        => (await GetPortfolioAsync(cancellationToken)).Certifications;

    public async Task<IReadOnlyList<ServiceItem>> GetServicesAsync(CancellationToken cancellationToken = default)
        => (await GetPortfolioAsync(cancellationToken)).Services;
}
