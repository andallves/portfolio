import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { CONTACT } from '@core/data/contact';
import { ScrollLockService } from '@core/services/scroll-lock.service';

export interface Particle {
  x: number;
  y: number;
  color: string;
  radius: string;
}

const PARTICLE_COLORS = ['#2cc6d4', '#3ddc97', '#ff8a3d', '#6fe3ee'];

/** Confete distribuído em círculo ao redor do ícone de sucesso. */
export const createParticles = (count = 10): Particle[] =>
  Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const distance = 62 + (i % 3) * 12;
    return {
      x: Math.round(Math.cos(angle) * distance),
      y: Math.round(Math.sin(angle) * distance),
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
      radius: i % 2 ? '2px' : '50%',
    };
  });

@Component({
  selector: 'app-send-feedback',
  templateUrl: './send-feedback.component.html',
  styleUrl: './send-feedback.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'close()' },
})
export class SendFeedbackComponent implements AfterViewInit, OnDestroy {
  private readonly scrollLock = inject(ScrollLockService);
  private readonly primaryButton =
    viewChild.required<ElementRef<HTMLButtonElement>>('primaryButton');

  readonly status = input.required<'sent' | 'error'>();
  readonly closed = output<void>();
  readonly retried = output<void>();

  protected readonly contact = CONTACT;
  protected readonly success = computed(() => this.status() === 'sent');
  protected readonly particles = computed(() =>
    this.success() ? createParticles() : []
  );

  constructor() {
    this.scrollLock.lock();
  }

  ngAfterViewInit(): void {
    this.primaryButton().nativeElement.focus();
  }

  ngOnDestroy(): void {
    this.scrollLock.unlock();
  }

  close(): void {
    this.closed.emit();
  }

  retry(): void {
    this.retried.emit();
  }
}
