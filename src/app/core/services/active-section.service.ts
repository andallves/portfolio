import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';

/** Indica qual seção está sob o menu, para destacar o link correspondente. */
@Injectable({ providedIn: 'root' })
export class ActiveSectionService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly activeState = signal('home');
  private observer?: IntersectionObserver;

  readonly active = this.activeState.asReadonly();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
  }

  track(ids: string[]): void {
    const win = this.document.defaultView;
    if (!this.isBrowser || !win || !('IntersectionObserver' in win)) return;

    this.observer?.disconnect();
    this.observer = new win.IntersectionObserver(
      entries => this.onIntersect(entries),
      { rootMargin: '-45% 0px -50% 0px' }
    );

    ids
      .map(id => this.document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      .forEach(el => this.observer?.observe(el));
  }

  onIntersect(
    entries: Pick<IntersectionObserverEntry, 'isIntersecting' | 'target'>[]
  ): void {
    const visible = entries.find(entry => entry.isIntersecting);
    if (visible) this.activeState.set(visible.target.id);
  }
}
