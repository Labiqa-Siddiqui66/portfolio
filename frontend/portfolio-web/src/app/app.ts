import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { INITIAL_PORTFOLIO_DATA } from './core/data/fallback-portfolio.data';
import { PortfolioData } from './core/models/portfolio.models';
import { PortfolioService } from './core/services/portfolio.service';
import { NavbarComponent } from './layout/navbar/navbar';
import { FooterComponent } from './layout/footer/footer';
import { HeroComponent } from './sections/hero/hero';
import { AboutComponent } from './sections/about/about';
import { ExperienceComponent } from './sections/experience/experience';
import { ProjectsComponent } from './sections/projects/projects';
import { SkillsComponent } from './sections/skills/skills';
import { CertificationsComponent } from './sections/certifications/certifications';
import { ServicesComponent } from './sections/services/services';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    FooterComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    ProjectsComponent,
    SkillsComponent,
    CertificationsComponent,
    ServicesComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {
  private readonly portfolioService = inject(PortfolioService);

  // Start immediately with bundled snapshot for instant render & Google SEO crawling,
  // then seamlessly refresh from the live .NET API once it responds.
  readonly portfolio = signal<PortfolioData>(INITIAL_PORTFOLIO_DATA);
  readonly activeSection = signal<string>('home');

  readonly resumeUrl = computed(() => {
    const endpoint = this.portfolio().profile.resumeEndpoint;
    return this.portfolioService.getResumeUrl(endpoint);
  });

  private observer?: IntersectionObserver;

  ngOnInit(): void {
    setTimeout(() => this.observeSections(), 100);
    this.syncFromApi();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private syncFromApi(): void {
    if (!this.portfolioService.hasConfiguredApi()) {
      return;
    }

    this.portfolioService.getPortfolio().subscribe({
      next: (liveData) => {
        this.portfolio.set(liveData);
      },
      error: () => {
        // Keep bundled snapshot visible if the API is temporarily cold-starting or offline.
      }
    });
  }

  private observeSections(): void {
    this.observer?.disconnect();
    const ids = ['home', 'about', 'experience', 'projects', 'skills', 'certifications', 'services'];

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) {
        this.observer.observe(el);
      }
    }
  }
}
