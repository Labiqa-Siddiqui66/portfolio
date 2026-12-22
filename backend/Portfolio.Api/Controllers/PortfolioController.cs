using Microsoft.AspNetCore.Mvc;
using Portfolio.Api.Models;
using Portfolio.Api.Repositories;

namespace Portfolio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class PortfolioController : ControllerBase
{
    private readonly IPortfolioRepository _repository;
    private readonly IWebHostEnvironment _environment;

    public PortfolioController(IPortfolioRepository repository, IWebHostEnvironment environment)
    {
        _repository = repository;
        _environment = environment;
    }

    [HttpGet]
    [ProducesResponseType(typeof(PortfolioData), StatusCodes.Status200OK)]
    public async Task<ActionResult<PortfolioData>> GetPortfolio(CancellationToken cancellationToken)
    {
        var portfolio = await _repository.GetPortfolioAsync(cancellationToken);

        // Hide phone number from public payload when ShowPhone is false
        if (!portfolio.Profile.ShowPhone)
        {
            portfolio = CloneWithHiddenPhone(portfolio);
        }

        return Ok(portfolio);
    }

    [HttpGet("projects")]
    [ProducesResponseType(typeof(IReadOnlyList<ProjectItem>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<ProjectItem>>> GetProjects(
        [FromQuery] string? category = null,
        CancellationToken cancellationToken = default)
    {
        var projects = await _repository.GetProjectsAsync(category, cancellationToken);
        return Ok(projects);
    }

    [HttpGet("skills")]
    [ProducesResponseType(typeof(IReadOnlyList<SkillCategory>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<SkillCategory>>> GetSkills(CancellationToken cancellationToken)
        => Ok(await _repository.GetSkillCategoriesAsync(cancellationToken));

    [HttpGet("experience")]
    [ProducesResponseType(typeof(IReadOnlyList<ExperienceItem>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<ExperienceItem>>> GetExperience(CancellationToken cancellationToken)
        => Ok(await _repository.GetExperienceAsync(cancellationToken));

    [HttpGet("certifications")]
    [ProducesResponseType(typeof(IReadOnlyList<CertificationItem>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<CertificationItem>>> GetCertifications(CancellationToken cancellationToken)
        => Ok(await _repository.GetCertificationsAsync(cancellationToken));

    [HttpGet("services")]
    [ProducesResponseType(typeof(IReadOnlyList<ServiceItem>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<ServiceItem>>> GetServices(CancellationToken cancellationToken)
        => Ok(await _repository.GetServicesAsync(cancellationToken));

    [HttpGet("resume")]
    public IActionResult DownloadResume()
    {
        var webRoot = _environment.WebRootPath ?? Path.Combine(_environment.ContentRootPath, "wwwroot");
        var filePath = Path.Combine(webRoot, "files", "Labiqa_Siddiqui_CV.pdf");

        if (!System.IO.File.Exists(filePath))
        {
            return NotFound(new { message = "Resume PDF not found." });
        }

        return PhysicalFile(filePath, "application/pdf", "Labiqa_Siddiqui_CV.pdf");
    }

    private static PortfolioData CloneWithHiddenPhone(PortfolioData source) => new()
    {
        Profile = new ProfileInfo
        {
            FullName = source.Profile.FullName,
            Initials = source.Profile.Initials,
            Title = source.Profile.Title,
            Headline = source.Profile.Headline,
            Bio = source.Profile.Bio,
            Summary = source.Profile.Summary,
            Location = source.Profile.Location,
            AvailabilityStatus = source.Profile.AvailabilityStatus,
            Email = source.Profile.Email,
            Phone = string.Empty,
            ShowPhone = false,
            LinkedInUrl = source.Profile.LinkedInUrl,
            GithubUrl = source.Profile.GithubUrl,
            AvatarUrl = source.Profile.AvatarUrl,
            ResumeEndpoint = source.Profile.ResumeEndpoint,
            Languages = source.Profile.Languages
        },
        Stats = source.Stats,
        Education = source.Education,
        Experience = source.Experience,
        Projects = source.Projects,
        SkillCategories = source.SkillCategories,
        Certifications = source.Certifications,
        Services = source.Services
    };
}
