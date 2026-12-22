import { Component, HostListener, inject, input, signal } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';

export interface NavItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  readonly themeService = inject(ThemeService);

  readonly fullName = input<string>('Labiqa Siddiqui');
  readonly initials = input<string>('LS');
  readonly resumeUrl = input<string>('');
  readonly activeSection = input<string>('home');

  readonly mobileMenuOpen = signal(false);
  readonly scrolled = signal(false);

  readonly navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'services', label: 'Services' }
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
