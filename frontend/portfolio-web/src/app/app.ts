import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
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

  readonly portfolio = signal<PortfolioData | null>(null);
  readonly loading = signal<boolean>(true);
  readonly error = signal<string | null>(null);
  readonly activeSection = signal<string>('home');

  readonly resumeUrl = computed(() => {
    const endpoint = this.portfolio()?.profile.resumeEndpoint;
    return endpoint ? this.portfolioService.getResumeUrl(endpoint) : '';
  });

  private observer?: IntersectionObserver;

  ngOnInit(): void {
    this.loadPortfolio();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  loadPortfolio(): void {
    this.loading.set(true);
    this.error.set(null);

    this.portfolioService.getPortfolio().subscribe({
      next: (data) => {
        this.portfolio.set(data);
        this.loading.set(false);
        setTimeout(() => this.observeSections(), 100);
      },
      error: () => {
        this.error.set(
          'Could not connect to the .NET Portfolio API. Make sure Portfolio.Api is running on http://localhost:5153.'
        );
        this.loading.set(false);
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
