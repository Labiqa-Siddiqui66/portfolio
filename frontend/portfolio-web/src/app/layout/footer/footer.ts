import { Component, input } from '@angular/core';
import { ProfileInfo } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class FooterComponent {
  readonly profile = input.required<ProfileInfo>();
  readonly currentYear = new Date().getFullYear();

  readonly quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'services', label: 'Services' }
  ];
}
