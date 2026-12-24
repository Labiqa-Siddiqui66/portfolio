import { PortfolioData } from '../models/portfolio.models';

/**
 * Bundled initial snapshot for instant First Contentful Paint & Google SEO crawling.
 * As soon as the live .NET API responds, App seamlessly refreshes state with API data.
 */
export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: 'Labiqa Siddiqui',
    initials: 'LS',
    title: 'Full Stack Software Engineer',
    headline: 'Computer Systems Engineer – NED ’23 | .NET Core, C#, Angular, React & SQL',
    bio: 'Full Stack Developer with 4+ years of experience developing scalable web applications, building REST APIs, implementing business logic, and creating responsive user interfaces with a focus on performance, code quality, and maintainability.',
    summary:
      'Seeking a growth-oriented role where I can leverage my Full Stack Development expertise, contribute to innovative projects, and continuously expand my technical knowledge and professional capabilities.',
    location: 'Karachi, Pakistan',
    availabilityStatus: 'Full Stack Engineer • .NET Core & Angular',
    email: 'labiqa27ned@gmail.com',
    phone: '',
    showPhone: false,
    linkedInUrl: 'https://www.linkedin.com/in/labiqa2702/',
    githubUrl: 'https://github.com/Labiqa-Siddiqui66',
    avatarUrl: '',
    resumeEndpoint: '/Labiqa_Siddiqui_CV.pdf',
    languages: [
      { name: 'English', proficiency: 'Fluent' },
      { name: 'Urdu', proficiency: 'Native' },
      { name: 'Chinese', proficiency: 'Basic' }
    ]
  },
  stats: [
    { value: '4+', label: 'Years Building Web Apps' },
    { value: '7+', label: 'Projects Delivered' },
    { value: '3.627', label: 'BE CIS CGPA (NED)' },
    { value: '7', label: 'Certifications & Awards' }
  ],
  education: [
    {
      id: 1,
      degree: 'BE in Computer & Information Systems Engineering',
      institution: 'NED University of Engineering & Technology',
      period: '2019 – 2023',
      score: '3.627',
      scoreLabel: 'CGPA'
    },
    {
      id: 2,
      degree: 'Intermediate (Pre-Engineering)',
      institution: 'Saint Lawrence College',
      period: '2017 – 2019',
      score: '85.00%',
      scoreLabel: 'Percentage'
    },
    {
      id: 3,
      degree: 'Matriculation (Science Group)',
      institution: 'Premier Public School',
      period: '2015 – 2017',
      score: '86.35%',
      scoreLabel: 'Percentage'
    }
  ],
  experience: [
    {
      id: 1,
      role: 'Software Engineer',
      company: 'Aciano Technologies',
      period: 'Sep 2023 – Present',
      employmentType: 'Full-Time',
      isCurrent: true,
      description:
        'Working across internal company products and client-based engagements, contributing to full-stack architecture, feature delivery, and production maintenance.',
      highlights: [
        'Engineered core modules for enterprise platforms including ManageMinds (HR & workforce ops), DYSite (ASP.NET MVC CMS), and QDxAxis (online diagnostic lab platform).',
        'Designed and maintained scalable REST APIs, complex business logic, role-based access control, and SQL Server databases using .NET Core and Entity Framework.',
        'Managed IIS application publishing, server configuration, deployment troubleshooting, and Git-based CI/CD workflows.'
      ],
      techStack: ['.NET Core', 'C#', 'ASP.NET MVC', 'Angular', 'TypeScript', 'SQL Server', 'EF Core', 'IIS']
    },
    {
      id: 2,
      role: 'Web Development Intern',
      company: 'SYNC',
      period: 'Sep 2023 – Oct 2023',
      employmentType: 'Internship',
      isCurrent: false,
      description:
        'Completed hands-on full-stack web development projects with emphasis on clean UI responsiveness and modular JavaScript architecture.',
      highlights: ['Awarded a Letter of Recommendation for strong delivery quality and consistency.'],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap']
    },
    {
      id: 3,
      role: 'Web Development Intern',
      company: 'LetsGrowMore',
      period: 'Apr 2023',
      employmentType: 'Internship',
      isCurrent: false,
      description:
        'Built interactive single-page frontend applications including dynamic React-based enrollment flows.',
      highlights: ['Awarded a Letter of Recommendation recognizing technical execution and UI polish.'],
      techStack: ['React', 'JavaScript', 'HTML5', 'CSS3']
    },
    {
      id: 4,
      role: 'Web Development Intern',
      company: 'Interns.pk',
      period: 'Nov 2022 – Dec 2022',
      employmentType: 'Internship',
      isCurrent: false,
      description:
        'Trained in modern frontend and backend web development fundamentals, building responsive multi-page interfaces and dynamic web features.',
      highlights: ['Delivered responsive layouts and interactive web components across weekly milestone projects.'],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'PHP']
    },
    {
      id: 5,
      role: 'Machine Learning Intern',
      company: 'Smart CITY Lab – NED University',
      period: 'Apr 2022 – Aug 2022',
      employmentType: 'Research Internship',
      isCurrent: false,
      description:
        "Collaborated with researchers at NED University's Smart CITY Lab on applied Python and data-driven engineering tasks.",
      highlights: [
        'Gained foundational experience in Python data workflows, experimentation, and academic engineering research.'
      ],
      techStack: ['Python', 'Machine Learning', 'Data Analysis']
    }
  ],
  projects: [
    {
      id: 1,
      title: 'ManageMinds',
      subtitle: 'HR & Workforce Management Platform',
      period: 'Dec 2026 – Present',
      category: 'Enterprise',
      description:
        'Comprehensive employee management platform powering attendance tracking, employee records, project assignments, daily work logs, and performance evaluations for HR and workforce operations.',
      highlights: [
        'Attendance tracking and daily work log workflows',
        'Employee records, project assignments & performance evaluation',
        'Scalable REST API architecture with clean business-logic separation'
      ],
      techStack: ['.NET Core', 'C#', 'Angular', 'TypeScript', 'REST API', 'SQL Server'],
      repoUrl: '',
      liveUrl: '',
      featured: true
    },
    {
      id: 2,
      title: 'DYSite',
      subtitle: 'Dynamic ASP.NET MVC Content Management System',
      period: 'Dec 2026 – Present',
      category: 'Enterprise',
      description:
        'A CMS-based web application developed with ASP.NET MVC featuring dedicated administrative panels to manage and publish dynamic website content effortlessly.',
      highlights: [
        'Modular content panels for non-technical website administration',
        'Server-rendered Razor views backed by relational SQL storage',
        'Clean MVC architecture built for maintainability'
      ],
      techStack: ['ASP.NET MVC', 'C#', 'Razor Views', 'Entity Framework', 'SQL Server', 'Bootstrap'],
      repoUrl: '',
      liveUrl: '',
      featured: true
    },
    {
      id: 3,
      title: 'QDxAxis',
      subtitle: 'Online Diagnostic Laboratory Platform',
      period: 'Feb 2024 – Nov 2026',
      category: 'Enterprise',
      description:
        'An end-to-end online diagnostic laboratory platform enabling healthcare providers to order lab tests and supplies while empowering pathologists to diagnose cases and generate final patient reports with strict role-based access control.',
      highlights: [
        'Provider portal for lab test ordering and supply-order management',
        'Pathologist case-diagnosis workspace & final patient report generation',
        'Granular role-based access control (RBAC) across clinical workflows'
      ],
      techStack: ['.NET Core', 'Web API', 'Angular', 'Entity Framework', 'LINQ', 'SQL Server'],
      repoUrl: '',
      liveUrl: '',
      featured: true
    },
    {
      id: 4,
      title: 'E-Learning Website',
      subtitle: 'Online Programming Courses & Assessments',
      period: '2023',
      category: 'Full Stack',
      description:
        'An interactive online learning platform offering structured programming courses and graded quizzes designed to help students practice and strengthen their coding skills.',
      highlights: [
        'Structured course catalog with lesson progression',
        'Automated graded quizzes with immediate student feedback'
      ],
      techStack: ['ASP.NET', 'JavaScript', 'HTML5', 'CSS3', 'SQL Server'],
      repoUrl: '',
      liveUrl: '',
      featured: false
    },
    {
      id: 5,
      title: 'Chatting App',
      subtitle: 'Interactive Social & Messaging Web App',
      period: '2023',
      category: 'Full Stack',
      description:
        'A social chat application allowing users to upload profile pictures, curate personal photo galleries, connect with peers, and like other user profiles.',
      highlights: [
        'User profile customization with image uploads & galleries',
        'Interactive profile likes and messaging workflows'
      ],
      techStack: ['JavaScript', 'PHP', 'HTML5', 'CSS3', 'SQL'],
      repoUrl: '',
      liveUrl: '',
      featured: false
    },
    {
      id: 6,
      title: 'Quiz Application',
      subtitle: 'General Knowledge Assessment Tool',
      period: '2023',
      category: 'Frontend',
      description:
        'A clean web-based quiz application built for general knowledge assessments with interactive question flows and score evaluation.',
      highlights: [
        'Dynamic question navigation and real-time answer validation',
        'Responsive layout across desktop and mobile viewports'
      ],
      techStack: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
      repoUrl: '',
      liveUrl: '',
      featured: false
    },
    {
      id: 7,
      title: 'Course Registration Form',
      subtitle: 'Instant SPA Enrollment Interface',
      period: '2023',
      category: 'Frontend',
      description:
        'A React-based course enrollment registration interface that captures and renders submitted student details dynamically without full page reloads.',
      highlights: [
        'Zero-reload state updates using React component state',
        'Clean form validation and instant enrollment card rendering'
      ],
      techStack: ['React', 'JavaScript', 'HTML5', 'CSS3'],
      repoUrl: '',
      liveUrl: '',
      featured: false
    }
  ],
  skillCategories: [
    {
      id: 1,
      name: 'Frontend Engineering',
      icon: 'code',
      description: 'Responsive SPAs, component libraries, and modern UI styling.',
      skills: [
        'Angular',
        'React',
        'TypeScript',
        'JavaScript',
        'jQuery',
        'HTML5',
        'CSS3',
        'SCSS',
        'Bootstrap',
        'Tailwind CSS',
        'Razor Views'
      ]
    },
    {
      id: 2,
      name: 'Backend & APIs',
      icon: 'server',
      description: 'Clean business logic, REST APIs, ORM modeling, and MVC systems.',
      skills: ['C#', '.NET Core', 'ASP.NET MVC', 'REST Web API', 'Entity Framework (ORM)', 'LINQ', 'PHP', 'Python']
    },
    {
      id: 3,
      name: 'Databases',
      icon: 'database',
      description: 'Relational schema design, querying, and data integrity.',
      skills: ['SQL Server', 'PostgreSQL']
    },
    {
      id: 4,
      name: 'Deployment & DevOps',
      icon: 'cloud',
      description: 'Production publishing, server configuration, and automated pipelines.',
      skills: [
        'IIS',
        'Application Publishing',
        'Server Configuration',
        'Deployment Troubleshooting',
        'CI/CD',
        'Git',
        'Version Control'
      ]
    },
    {
      id: 5,
      name: 'AI & Productivity Tools',
      icon: 'sparkles',
      description: 'AI-assisted engineering workflows for faster, higher-quality delivery.',
      skills: ['Antigravity', 'Claude', 'ChatGPT']
    },
    {
      id: 6,
      name: 'Design & Documentation',
      icon: 'palette',
      description: 'Visual assets, UI mockups, and technical documentation.',
      skills: ['Adobe Photoshop', 'Canva', 'MS Office']
    }
  ],
  certifications: [
    {
      id: 1,
      title: 'SQL and Relational Databases',
      issuer: 'Coursera',
      category: 'Course Certification',
      credentialNote: 'Relational modeling, SQL querying & database fundamentals'
    },
    {
      id: 2,
      title: 'CSS and JavaScript',
      issuer: 'Coursera',
      category: 'Course Certification',
      credentialNote: 'Modern styling, layout engineering & interactive scripting'
    },
    {
      id: 3,
      title: 'Programming for Everybody',
      issuer: 'Coursera',
      category: 'Course Certification',
      credentialNote: 'Core programming foundations and problem solving with Python'
    },
    {
      id: 4,
      title: 'Web Development Internship',
      issuer: 'SYNC',
      category: 'Internship & Recognition',
      credentialNote: 'Awarded Letter of Recommendation'
    },
    {
      id: 5,
      title: 'Web Development Internship',
      issuer: 'LetsGrowMore',
      category: 'Internship & Recognition',
      credentialNote: 'Awarded Letter of Recommendation'
    },
    {
      id: 6,
      title: 'Web Development Internship',
      issuer: 'Interns.pk',
      category: 'Internship',
      credentialNote: 'Completed full-stack web development training track'
    },
    {
      id: 7,
      title: 'Certificate in Information Technology',
      issuer: 'Professional Certification',
      category: 'Foundations',
      credentialNote: 'Core IT systems, computing & productivity tools'
    }
  ],
  services: [
    {
      id: 1,
      title: 'Full-Stack Web Applications',
      tag: 'End-to-End',
      icon: 'layers',
      description:
        'Design and build complete, production-ready web platforms pairing Angular or React frontends with .NET Core backends.',
      deliverables: [
        'Clean multi-layer architecture ready to scale',
        'Responsive desktop & mobile interfaces',
        'Role-based access control & workflow automation'
      ]
    },
    {
      id: 2,
      title: '.NET REST API & Backend Engineering',
      tag: 'Backend',
      icon: 'api',
      description:
        'Robust ASP.NET Core Web APIs and MVC services engineered for reliability, security, and maintainability.',
      deliverables: [
        'RESTful endpoints with OpenAPI / Swagger docs',
        'Entity Framework Core, LINQ & business logic layers',
        'Authentication, validation & error handling'
      ]
    },
    {
      id: 3,
      title: 'Angular & React UI Development',
      tag: 'Frontend',
      icon: 'layout',
      description:
        'Fast, modern, component-driven interfaces built with TypeScript, Angular, React, Tailwind CSS, SCSS, and Bootstrap.',
      deliverables: [
        'Reusable standalone components & clean state flow',
        'Dark/light theming and accessible navigation',
        'API integration and smooth UX polish'
      ]
    },
    {
      id: 4,
      title: 'Custom CMS & Admin Dashboards',
      tag: 'Operations',
      icon: 'dashboard',
      description:
        'Tailored internal portals, HR management systems, and dynamic content panels that empower teams to manage data independently.',
      deliverables: [
        'Dynamic CRUD panels & audit-friendly workflows',
        'Reporting views, filters & data exports',
        'Clean UX designed for daily operational use'
      ]
    },
    {
      id: 5,
      title: 'Database Design & SQL Optimization',
      tag: 'Data',
      icon: 'database',
      description: 'Structured relational database architecture for SQL Server and PostgreSQL built for accuracy and speed.',
      deliverables: [
        'Normalized schemas & foreign-key integrity',
        'Optimized SQL queries and EF Core migrations',
        'Seamless migration from static data to SQL'
      ]
    },
    {
      id: 6,
      title: 'Deployment, IIS & Azure CI/CD',
      tag: 'DevOps',
      icon: 'rocket',
      description: 'Take applications smoothly from local machines to live production on IIS servers or Microsoft Azure.',
      deliverables: [
        'IIS publishing, server configuration & troubleshooting',
        'Automated GitHub Actions / Azure CI/CD pipelines',
        'Environment configuration, CORS & health monitoring'
      ]
    }
  ]
};
