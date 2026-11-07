import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  Renderer2,
} from '@angular/core';

const getWindow = (): Window | null =>
  typeof window === 'undefined' ? null : window;

@Directive({
  selector: '[appScrollClass]',
  standalone: true,
})
export class ScrollClassDirective implements AfterViewInit, OnDestroy {
  // tempo em ms que o elemento precisa permanecer fora do viewport antes de aplicar 'hidden'
  @Input('appScrollClassDelay') delay = 120;

  private observer?: IntersectionObserver;
  private removeTimeout: ReturnType<typeof setTimeout> | null = null;
  private fallbackRafId: number | null = null;
  private lastIsVisible = false;

  constructor(
    private readonly elementRef: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2
  ) {}

  ngAfterViewInit(): void {
    const win = getWindow();
    if (!win) return;

    if ('IntersectionObserver' in win) {
      this.observer = new IntersectionObserver(
        entries => entries.forEach(entry => this.handleEntry(entry)),
        {
          root: null,
          threshold: [0, 0.01, 1],
        }
      );
      this.observer.observe(this.elementRef.nativeElement);
    } else {
      const check = () => {
        this.checkBounding();
        this.fallbackRafId = win.requestAnimationFrame(check);
      };
      this.fallbackRafId = win.requestAnimationFrame(check);
    }

    this.checkBounding();
  }

  private handleEntry(entry: IntersectionObserverEntry) {
    const fullyOut = entry.intersectionRatio === 0;
    if (fullyOut) {
      this.scheduleRemove();
      this.lastIsVisible = false;
    } else {
      this.applyVisibility();
    }
  }

  private isOutOfViewport(): boolean {
    const win = getWindow();
    if (!win) return false;

    const rect = this.elementRef.nativeElement.getBoundingClientRect();
    const viewportHeight =
      win.innerHeight || win.document.documentElement.clientHeight || 0;
    return rect.bottom <= 0 || rect.top >= viewportHeight;
  }

  // Fallback path: calcula manualmente se o elemento está visível
  private checkBounding() {
    if (!getWindow()) return;

    if (this.isOutOfViewport()) {
      this.scheduleRemove();
      this.lastIsVisible = false;
    } else {
      this.applyVisibility();
    }
  }

  private applyVisibility() {
    this.cancelRemove();
    if (!this.lastIsVisible) {
      this.renderer.addClass(this.elementRef.nativeElement, 'show');
      this.renderer.removeClass(this.elementRef.nativeElement, 'hidden');
      this.lastIsVisible = true;
    }
  }

  private scheduleRemove() {
    if (this.removeTimeout != null) return; // já agendado

    this.removeTimeout = setTimeout(() => {
      if (this.isOutOfViewport()) {
        this.renderer.removeClass(this.elementRef.nativeElement, 'show');
        this.renderer.addClass(this.elementRef.nativeElement, 'hidden');
      }
      this.removeTimeout = null;
    }, this.delay);
  }

  private cancelRemove() {
    if (this.removeTimeout != null) {
      clearTimeout(this.removeTimeout);
      this.removeTimeout = null;
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = undefined;

    const win = getWindow();
    if (this.fallbackRafId != null && win) {
      win.cancelAnimationFrame(this.fallbackRafId);
      this.fallbackRafId = null;
    }
    this.cancelRemove();
  }
}
