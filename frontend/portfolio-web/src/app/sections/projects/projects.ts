import { Component, computed, input, signal } from '@angular/core';
import { ProjectItem } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent {
  readonly projects = input.required<ProjectItem[]>();
  readonly selectedCategory = signal<string>('All');

  readonly categories = computed(() => {
    const unique = new Set(this.projects().map((p) => p.category));
    return ['All', ...Array.from(unique)];
  });

  readonly filteredProjects = computed(() => {
    const active = this.selectedCategory();
    if (active === 'All') {
      return this.projects();
    }
    return this.projects().filter((p) => p.category === active);
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }
}
