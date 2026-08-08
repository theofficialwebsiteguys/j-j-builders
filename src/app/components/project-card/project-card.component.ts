import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../data/projects';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  /** Set true for the first, above-the-fold card to skip lazy-loading */
  @Input() priority = false;
}
