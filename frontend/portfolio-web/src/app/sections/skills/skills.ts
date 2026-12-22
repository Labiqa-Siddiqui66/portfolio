import { Component, input } from '@angular/core';
import { SkillCategory } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent {
  readonly skillCategories = input.required<SkillCategory[]>();
}
