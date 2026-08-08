import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-estimate-cta',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './estimate-cta.component.html',
  styleUrl: './estimate-cta.component.scss',
})
export class EstimateCtaComponent {
  @Input() titleLines: string[] = ["LET'S BUILD", 'SOMETHING BETTER.'];
  @Input() subtitle = 'Tell us about your project and let’s get started.';
  @Input() backgroundImage = '';
  @Input() compact = false;
}
