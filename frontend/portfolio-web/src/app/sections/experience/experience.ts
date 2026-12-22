import { Component, input } from '@angular/core';
import { ExperienceItem } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class ExperienceComponent {
  readonly experience = input.required<ExperienceItem[]>();
}
