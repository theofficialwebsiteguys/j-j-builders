import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProjectImage } from '../../data/projects';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-project-gallery',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './project-gallery.component.html',
  styleUrl: './project-gallery.component.scss',
})
export class ProjectGalleryComponent {
  @Input({ required: true }) images: ProjectImage[] = [];
  @Output() imageClick = new EventEmitter<number>();
}
