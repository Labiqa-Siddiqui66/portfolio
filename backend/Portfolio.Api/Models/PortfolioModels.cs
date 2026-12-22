namespace Portfolio.Api.Models;

public sealed class PortfolioData
{
    public ProfileInfo Profile { get; set; } = new();
    public List<StatItem> Stats { get; set; } = [];
    public List<EducationItem> Education { get; set; } = [];
    public List<ExperienceItem> Experience { get; set; } = [];
    public List<ProjectItem> Projects { get; set; } = [];
    public List<SkillCategory> SkillCategories { get; set; } = [];
    public List<CertificationItem> Certifications { get; set; } = [];
    public List<ServiceItem> Services { get; set; } = [];
}

public sealed class ProfileInfo
{
    public string FullName { get; set; } = string.Empty;
    public string Initials { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Headline { get; set; } = string.Empty;
    public string Bio { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public string Location { get; set; } = string.Empty;
    public string AvailabilityStatus { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public bool ShowPhone { get; set; }
    public string LinkedInUrl { get; set; } = string.Empty;
    public string GithubUrl { get; set; } = string.Empty;
    public string AvatarUrl { get; set; } = string.Empty;
    public string ResumeEndpoint { get; set; } = "/api/portfolio/resume";
    public List<LanguageItem> Languages { get; set; } = [];
}

public sealed class LanguageItem
{
    public string Name { get; set; } = string.Empty;
    public string Proficiency { get; set; } = string.Empty;
}

public sealed class StatItem
{
    public string Value { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
}

public sealed class EducationItem
{
    public int Id { get; set; }
    public string Degree { get; set; } = string.Empty;
    public string Institution { get; set; } = string.Empty;
    public string Period { get; set; } = string.Empty;
    public string Score { get; set; } = string.Empty;
    public string ScoreLabel { get; set; } = string.Empty;
}

public sealed class ExperienceItem
{
    public int Id { get; set; }
    public string Role { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public string Period { get; set; } = string.Empty;
    public string EmploymentType { get; set; } = string.Empty;
    public bool IsCurrent { get; set; }
    public string Description { get; set; } = string.Empty;
    public List<string> Highlights { get; set; } = [];
    public List<string> TechStack { get; set; } = [];
}

public sealed class ProjectItem
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Subtitle { get; set; } = string.Empty;
    public string Period { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<string> Highlights { get; set; } = [];
    public List<string> TechStack { get; set; } = [];
    public string RepoUrl { get; set; } = string.Empty;
    public string LiveUrl { get; set; } = string.Empty;
    public bool Featured { get; set; }
}

public sealed class SkillCategory
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<string> Skills { get; set; } = [];
}

public sealed class CertificationItem
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Issuer { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string CredentialNote { get; set; } = string.Empty;
}

public sealed class ServiceItem
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Tag { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<string> Deliverables { get; set; } = [];
}
