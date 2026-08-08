import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * Very subtle scroll-linked parallax for a single background image element.
 * Only animates while in view; disabled entirely under prefers-reduced-motion.
 */
@Directive({
  selector: '[appParallax]',
  standalone: true,
})
export class ParallaxDirective implements OnInit, OnDestroy {
  /** Max pixel shift in either direction */
  @Input('appParallax') strength = 26;

  private readonly el = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;
  private inView = false;
  private ticking = false;
  private readonly reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  private readonly onScroll = (): void => {
    if (!this.inView || this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      const rect = this.el.nativeElement.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      this.el.nativeElement.style.transform = `translate3d(0, ${clamped * this.strength}px, 0) scale(1.08)`;
      this.ticking = false;
    });
  };

  ngOnInit(): void {
    if (this.reduceMotion || typeof IntersectionObserver === 'undefined') return;

    this.io = new IntersectionObserver(
      (entries) => {
        this.inView = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0 },
    );
    this.io.observe(this.el.nativeElement);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.io?.disconnect();
  }
}
