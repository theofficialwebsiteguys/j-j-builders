import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ProjectImage } from '../../data/projects';

@Component({
  selector: 'app-image-lightbox',
  standalone: true,
  templateUrl: './image-lightbox.component.html',
  styleUrl: './image-lightbox.component.scss',
})
export class ImageLightboxComponent implements OnChanges {
  @Input() images: ProjectImage[] = [];
  @Input() activeIndex: number | null = null;
  @Output() activeIndexChange = new EventEmitter<number | null>();

  @ViewChild('panel') panelRef?: ElementRef<HTMLElement>;

  private touchStartX = 0;
  private touchStartY = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if ('activeIndex' in changes) {
      const isOpen = this.activeIndex !== null;
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (isOpen) {
        queueMicrotask(() => this.panelRef?.nativeElement.focus());
      }
    }
  }

  get isOpen(): boolean {
    return this.activeIndex !== null;
  }

  close(): void {
    this.activeIndex = null;
    this.activeIndexChange.emit(null);
    document.body.style.overflow = '';
  }

  next(): void {
    if (this.activeIndex === null || this.images.length === 0) return;
    this.activeIndex = (this.activeIndex + 1) % this.images.length;
    this.activeIndexChange.emit(this.activeIndex);
  }

  prev(): void {
    if (this.activeIndex === null || this.images.length === 0) return;
    this.activeIndex = (this.activeIndex - 1 + this.images.length) % this.images.length;
    this.activeIndexChange.emit(this.activeIndex);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.isOpen) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'ArrowRight') this.next();
    if (event.key === 'ArrowLeft') this.prev();
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].clientX;
    this.touchStartY = event.changedTouches[0].clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    const dx = event.changedTouches[0].clientX - this.touchStartX;
    const dy = event.changedTouches[0].clientY - this.touchStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      dx < 0 ? this.next() : this.prev();
    }
  }
}
