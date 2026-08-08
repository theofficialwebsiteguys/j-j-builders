import { Component, Input } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './section-header.component.html',
  styleUrl: './section-header.component.scss',
})
export class SectionHeaderComponent {
  /** Small gold eyebrow label above the title */
  @Input() eyebrow = '';
  /** Title lines, each rendered on its own line */
  @Input() titleLines: string[] = [];
  /** Colors the final title line gold — use sparingly */
  @Input() accentLast = false;
  @Input() subtitle = '';
  @Input() align: 'left' | 'center' = 'left';
  @Input() theme: 'dark' | 'light' = 'dark';
}
