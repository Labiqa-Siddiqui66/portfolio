import { Component, input } from '@angular/core';
import { ProfileInfo, StatItem } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {
  readonly profile = input.required<ProfileInfo>();
  readonly stats = input.required<StatItem[]>();
  readonly resumeUrl = input<string>('');

  readonly coreStack = ['.NET Core', 'C#', 'Angular', 'React', 'TypeScript', 'SQL Server'];
}
