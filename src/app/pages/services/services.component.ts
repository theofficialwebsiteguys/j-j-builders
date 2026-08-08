import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../data/services';
import { EstimateCtaComponent } from '../../components/estimate-cta/estimate-cta.component';
import { RevealDirective } from '../../directives/reveal.directive';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, EstimateCtaComponent, RevealDirective],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent implements OnInit {
  private readonly seo = inject(SeoService);

  readonly services = SERVICES;

  ngOnInit(): void {
    this.seo.set({
      title: 'Services',
      description:
        'Roofing, decks and outdoor living, additions, new construction, and restoration & repair — premium building services from J & J Building & Restoration LLC.',
    });
  }
}
