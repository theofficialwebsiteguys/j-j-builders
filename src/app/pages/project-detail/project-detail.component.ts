import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PROJECTS, getProjectBySlug } from '../../data/projects';
import { ProjectGalleryComponent } from '../../components/project-gallery/project-gallery.component';
import { ImageLightboxComponent } from '../../components/image-lightbox/image-lightbox.component';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { EstimateCtaComponent } from '../../components/estimate-cta/estimate-cta.component';
import { RevealDirective } from '../../directives/reveal.directive';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, ProjectGalleryComponent, ImageLightboxComponent, ProjectCardComponent, EstimateCtaComponent, RevealDirective],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );

  readonly project = computed(() => getProjectBySlug(this.slug()));

  readonly otherProjects = computed(() => {
    const current = this.project();
    return PROJECTS.filter((p) => p.slug !== current?.slug).slice(0, 3);
  });

  lightboxIndex: number | null = null;

  constructor() {
    effect(() => {
      const project = this.project();
      if (!project) {
        this.router.navigateByUrl('/our-work');
        return;
      }
      this.seo.set({
        title: project.title,
        description: project.summary,
        image: '/' + project.coverImage,
      });
    });
  }
}
