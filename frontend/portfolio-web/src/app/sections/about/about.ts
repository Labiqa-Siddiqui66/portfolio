import { Component, input } from '@angular/core';
import { EducationItem, ProfileInfo } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  readonly profile = input.required<ProfileInfo>();
  readonly education = input.required<EducationItem[]>();
}
