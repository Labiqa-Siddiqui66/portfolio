export interface PortfolioData {
  profile: ProfileInfo;
  stats: StatItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skillCategories: SkillCategory[];
  certifications: CertificationItem[];
  services: ServiceItem[];
}

export interface ProfileInfo {
  fullName: string;
  initials: string;
  title: string;
  headline: string;
  bio: string;
  summary: string;
  location: string;
  availabilityStatus: string;
  email: string;
  phone: string;
  showPhone: boolean;
  linkedInUrl: string;
  githubUrl: string;
  avatarUrl: string;
  resumeEndpoint: string;
  languages: LanguageItem[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  employmentType: string;
  isCurrent: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
}

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  category: string;
  description: string;
  highlights: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface SkillCategory {
  id: number;
  name: string;
  icon: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  category: string;
  credentialNote: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  tag: string;
  icon: string;
  description: string;
  deliverables: string[];
}
