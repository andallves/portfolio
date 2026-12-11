import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { ScrollProgressService } from '@core/services/scroll-progress.service';
import { IconComponent } from '@shared/components/icon/icon.component';

/** Circunferência do anel (2πr, r = 22). */
export const RING_LENGTH = 138.2;

@Component({
  selector: 'app-back-to-top',
  imports: [IconComponent],
  template: `
    <a
      class="to-top"
      href="#home"
      aria-label="Voltar ao topo"
      [class.to-top--visible]="visible()">
      <svg class="to-top__ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" class="to-top__track" />
        <circle
          cx="24"
          cy="24"
          r="22"
          class="to-top__bar"
          [attr.stroke-dasharray]="ringLength"
          [attr.stroke-dashoffset]="dashOffset()" />
      </svg>
      <app-icon name="arrow-up" />
    </a>
  `,
  styleUrl: './back-to-top.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackToTopComponent {
  private readonly progress = inject(ScrollProgressService).progress;

  protected readonly ringLength = RING_LENGTH;
  protected readonly visible = computed(() => this.progress() > 0.05);
  protected readonly dashOffset = computed(
    () => RING_LENGTH * (1 - this.progress())
  );
}
