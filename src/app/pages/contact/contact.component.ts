import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SERVICES } from '../../data/services';
import { RevealDirective } from '../../directives/reveal.directive';
import { SeoService } from '../../services/seo.service';

interface ContactForm {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  projectLocation: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent implements OnInit {
  private readonly seo = inject(SeoService);

  readonly serviceTypes = [...SERVICES.map((s) => s.title), 'Other'];

  readonly model: ContactForm = {
    name: '',
    phone: '',
    email: '',
    projectType: '',
    projectLocation: '',
    message: '',
  };

  readonly submitted = signal(false);

  ngOnInit(): void {
    this.seo.set({
      title: 'Contact & Free Estimate',
      description:
        'Request a free estimate from J & J Building & Restoration LLC. Call, email, or send project details and we’ll get back to you.',
    });
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    // TODO: wire this up to a real submission endpoint (email service / CRM / API).
    // For now this simply confirms receipt in the UI.
    this.submitted.set(true);
    form.resetForm();
  }
}
