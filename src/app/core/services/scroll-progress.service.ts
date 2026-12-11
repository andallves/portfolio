import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';

/** Progresso de leitura da página, de 0 (topo) a 1 (fim). */
@Injectable({ providedIn: 'root' })
export class ScrollProgressService {
  private readonly document = inject(DOCUMENT);
  private readonly progressState = signal(0);

  readonly progress = this.progressState.asReadonly();

  constructor() {
    const win = this.document.defaultView;
    if (!isPlatformBrowser(inject(PLATFORM_ID)) || !win) return;

    const update = () => this.progressState.set(this.measure());
    win.addEventListener('scroll', update, { passive: true });
    inject(DestroyRef).onDestroy(() =>
      win.removeEventListener('scroll', update)
    );
    update();
  }

  measure(): number {
    const root = this.document.documentElement;
    const scrollable = root.scrollHeight - root.clientHeight;
    if (scrollable <= 0) return 0;
    return Math.min(1, Math.max(0, root.scrollTop / scrollable));
  }
}
