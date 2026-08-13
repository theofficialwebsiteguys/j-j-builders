import { Component, OnInit, inject } from '@angular/core';
import { PROJECTS } from '../../data/projects';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { EstimateCtaComponent } from '../../components/estimate-cta/estimate-cta.component';
import { RevealDirective } from '../../directives/reveal.directive';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCardComponent, EstimateCtaComponent, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements OnInit {
  private readonly seo = inject(SeoService);

  readonly projects = PROJECTS;

  ngOnInit(): void {
    this.seo.set({
      title: 'Our Work',
      description:
        'Browse completed J & J Building & Restoration projects — roofing, decks, additions and new construction across New Hampshire, with a focus on the Lakes Region.',
    });
  }
}
