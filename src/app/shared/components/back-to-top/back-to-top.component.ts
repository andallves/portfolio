import {
  Component,
  DestroyRef,
  inject,
  NgZone,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { fromEvent } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonSecondaryComponent } from '../button-secondary/button-secondary.component';
import { Icon } from '@core/models/entities/icon';
import { upArrow } from '@core/data/icons';

const SCROLL_THRESHOLD = 100;

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [ButtonSecondaryComponent],
  templateUrl: './back-to-top.component.html',
  styleUrl: './back-to-top.component.scss',
})
export class BackToTopComponent implements OnInit {
  readonly showButton = signal(false);
  protected readonly upArrow: Icon = upArrow;

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    if (!this.isBrowser) return;

    // Escuta o scroll fora da zona do Angular e só volta para ela
    // quando a visibilidade do botão realmente muda.
    this.ngZone.runOutsideAngular(() => {
      fromEvent(window, 'scroll', { passive: true })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          const shouldShow = window.scrollY > SCROLL_THRESHOLD;
          if (shouldShow !== this.showButton()) {
            this.ngZone.run(() => this.showButton.set(shouldShow));
          }
        });
    });
  }

  backToTop(): void {
    if (!this.isBrowser) return;
    const reduceMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scroll({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
