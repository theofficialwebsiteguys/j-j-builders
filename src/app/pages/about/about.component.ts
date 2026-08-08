import { Component, OnInit, inject } from '@angular/core';
import { getFeaturedProjects } from '../../data/projects';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { EstimateCtaComponent } from '../../components/estimate-cta/estimate-cta.component';
import { RevealDirective } from '../../directives/reveal.directive';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ProjectCardComponent, EstimateCtaComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit {
  private readonly seo = inject(SeoService);

  readonly showcaseProjects = getFeaturedProjects().slice(0, 3);

  readonly approach = [
    {
      num: '01',
      title: 'Honest Estimates',
      text: 'No pressure and no upselling — just a clear, honest estimate for the work your property actually needs.',
    },
    {
      num: '02',
      title: 'Direct Communication',
      text: 'You’ll always know who you’re talking to and what’s happening on your project, start to finish.',
    },
    {
      num: '03',
      title: 'Careful On-Site Work',
      text: 'Your property is protected and respected throughout the job — and left clean when it’s done.',
    },
    {
      num: '04',
      title: 'Standing Behind It',
      text: 'The work is backed by the same people who built it, long after the last day on site.',
    },
  ];

  ngOnInit(): void {
    this.seo.set({
      title: 'About Us',
      description:
        'Learn about J & J Building & Restoration LLC — a hands-on building and restoration company focused on craftsmanship, honest communication, and work that lasts.',
    });
  }
}
