import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnInit,
  QueryList,
  ViewChildren,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionHeaderComponent } from '../../components/section-header/section-header.component';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { ProjectGalleryComponent } from '../../components/project-gallery/project-gallery.component';
import { ImageLightboxComponent } from '../../components/image-lightbox/image-lightbox.component';
import { EstimateCtaComponent } from '../../components/estimate-cta/estimate-cta.component';
import { RevealDirective } from '../../directives/reveal.directive';
import { ParallaxDirective } from '../../directives/parallax.directive';
import { getFeaturedProjects } from '../../data/projects';
import { SERVICES } from '../../data/services';
import { REVIEWS, Review } from '../../data/reviews';
import { ProjectImage } from '../../data/projects';
import { SeoService } from '../../services/seo.service';

const REVIEWS_PER_SLIDE = 3;

function chunk<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    SectionHeaderComponent,
    ProjectCardComponent,
    ProjectGalleryComponent,
    ImageLightboxComponent,
    EstimateCtaComponent,
    RevealDirective,
    ParallaxDirective,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, AfterViewInit {
  private readonly seo = inject(SeoService);

  readonly featuredProjects = getFeaturedProjects();
  readonly services = SERVICES;
  readonly reviews = REVIEWS;
  readonly reviewSlides: Review[][] = chunk(REVIEWS, REVIEWS_PER_SLIDE);

  readonly trustItems = ['Quality Craftsmanship', 'Free Estimates', 'Dependable Service', 'Built To Last'];

  readonly whyItems = [
    {
      num: '01',
      title: 'Quality Workmanship',
      text: 'Every project is built to a standard, not a shortcut — from the materials we choose to the way we finish a corner.',
    },
    {
      num: '02',
      title: 'Clear Communication',
      text: 'You always know what’s happening on your property and what’s coming next, from the first estimate to the final walkthrough.',
    },
    {
      num: '03',
      title: 'Attention to Detail',
      text: 'The parts no one else would notice are the parts we check twice — that’s what separates finished work from good-enough work.',
    },
    {
      num: '04',
      title: 'Respect for Your Property',
      text: 'Your home is treated like our own — protected, kept clean, and left better than we found it.',
    },
  ];

  readonly galleryPreviewImages: ProjectImage[] = [
    { src: 'assets/project1/3.jpg', alt: 'Roof tear-off in progress, shingles removed down to decking' },
    { src: 'assets/project2/4.jpg', alt: 'Lakefront cottage under construction with black railings' },
    { src: 'assets/project7/6.jpg', alt: 'Finished deck with staircases down to the yard on both ends' },
    { src: 'assets/project3/2.jpg', alt: 'Framed home addition under construction' },
    { src: 'assets/project8/1000001614.jpg', alt: 'Freshly stained covered front porch' },
    { src: 'assets/project5/3.jpg', alt: 'Elevated screened porch framing under construction' },
    { src: 'assets/project1/11.jpg', alt: 'Roofing crew at work on a steep roofline' },
    { src: 'assets/project2/7.jpg', alt: 'Floor framing for a lakefront cottage with lake views' },
    { src: 'assets/project4/9.jpg', alt: 'Screened porch framing with roof trusses' },
    { src: 'assets/project5/5.jpg', alt: 'Screened porch interior with roof framing detail' },
    { src: 'assets/project3/4.jpg', alt: 'House wrap and framing detail on a home addition' },
    { src: 'assets/project6/1.jpg', alt: 'Roofer at work on a shingle tear-off' },
  ];

  lightboxIndex: number | null = null;

  @ViewChildren('reviewSlideEl') private readonly reviewSlideEls?: QueryList<ElementRef<HTMLElement>>;

  reviewIndex = 0;
  reviewViewportHeight: number | null = null;
  private reviewTouchStartX = 0;

  nextReview(): void {
    this.reviewIndex = (this.reviewIndex + 1) % this.reviewSlides.length;
    this.updateReviewHeight();
  }

  prevReview(): void {
    this.reviewIndex = (this.reviewIndex - 1 + this.reviewSlides.length) % this.reviewSlides.length;
    this.updateReviewHeight();
  }

  goToReview(index: number): void {
    this.reviewIndex = index;
    this.updateReviewHeight();
  }

  onReviewTouchStart(event: TouchEvent): void {
    this.reviewTouchStartX = event.changedTouches[0].clientX;
  }

  onReviewTouchEnd(event: TouchEvent): void {
    const dx = event.changedTouches[0].clientX - this.reviewTouchStartX;
    if (Math.abs(dx) > 48) {
      dx < 0 ? this.nextReview() : this.prevReview();
    }
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateReviewHeight();
  }

  private updateReviewHeight(): void {
    const el = this.reviewSlideEls?.get(this.reviewIndex)?.nativeElement;
    if (el) this.reviewViewportHeight = el.offsetHeight;
  }

  ngOnInit(): void {
    this.seo.set({
      title: 'Premium Building, Remodeling & Restoration',
      description:
        'J & J Building & Restoration LLC delivers premium roofing, decks, additions and full-property restoration across New Hampshire, with a focus on the Lakes Region. Built right. Built strong.',
      image: '/assets/project4/17.jpg',
    });
  }

  ngAfterViewInit(): void {
    queueMicrotask(() => this.updateReviewHeight());
  }
}
