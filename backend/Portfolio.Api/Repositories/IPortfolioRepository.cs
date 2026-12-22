using Portfolio.Api.Models;

namespace Portfolio.Api.Repositories;

/// <summary>
/// Abstraction over portfolio content storage.
/// Phase 1: Implemented by <see cref="JsonPortfolioRepository"/> backed by Data/portfolio.json.
/// Phase 2: Replace registration in Program.cs with a SQL Server / EF Core implementation
///          plus CRUD write methods for the Admin Panel—no frontend contract changes required.
/// </summary>
public interface IPortfolioRepository
{
    Task<PortfolioData> GetPortfolioAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<ProjectItem>> GetProjectsAsync(string? category = null, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<SkillCategory>> GetSkillCategoriesAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<ExperienceItem>> GetExperienceAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<CertificationItem>> GetCertificationsAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<ServiceItem>> GetServicesAsync(CancellationToken cancellationToken = default);
}
