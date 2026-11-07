import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';

@Directive({
  selector: '[appCarouselItem]',
  standalone: true,
})
export class CarouselItemDirective implements AfterViewInit, OnChanges {
  @Input() appCarouselItem!: number;
  @Input() cardActive!: number;

  constructor(private readonly element: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    this.cardShow();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cardActive'] || changes['appCarouselItem']) {
      this.cardShow();
    }
  }

  private cardShow(): void {
    const distance = this.appCarouselItem - this.cardActive;

    if (distance === 0) {
      const { style } = this.element.nativeElement;
      style.transform = '';
      style.zIndex = `${this.cardActive}`;
      style.filter = 'none';
      style.opacity = '1';
      return;
    }

    this.applyStyles(Math.abs(distance), distance > 0 ? 1 : -1);
  }

  private applyStyles(cardStatus: number, direction: 1 | -1): void {
    const transformX = 120 * cardStatus * direction;
    const scale = 1 - 0.2 * cardStatus;
    const perspective = 16;
    const rotateY = direction === 1 ? '-1deg' : '1deg';

    const { style } = this.element.nativeElement;
    style.transform = `translateX(${transformX}px) scale(${scale}) perspective(${perspective}px) rotateY(${rotateY})`;
    style.zIndex = `${this.cardActive - cardStatus}`;
    style.filter = 'blur(5px)';
    style.opacity = `${cardStatus > 2 ? 0 : 0.6}`;
  }
}
