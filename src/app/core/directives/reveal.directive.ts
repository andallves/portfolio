import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';

/**
 * Adiciona a classe `is-visible` quando o elemento entra na tela, uma única vez.
 * A animação em si fica no CSS (`.reveal`, `.mask-rise`).
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private readonly element = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly win = inject(DOCUMENT).defaultView;
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (!this.isBrowser || !this.win) return;

    if (!('IntersectionObserver' in this.win)) {
      this.show();
      return;
    }

    this.observer = new this.win.IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) this.show();
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    this.observer.observe(this.element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  show(): void {
    this.element.classList.add('is-visible');
    this.observer?.disconnect();
  }
}
