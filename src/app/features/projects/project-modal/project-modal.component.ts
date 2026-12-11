import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { STACK_LABELS } from '@core/data/projects';
import { Project } from '@core/models/project';
import { ScrollLockService } from '@core/services/scroll-lock.service';
import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-project-modal',
  imports: [IconComponent],
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'close()',
    '(document:keydown.arrowleft)': 'previous()',
    '(document:keydown.arrowright)': 'next()',
  },
})
export class ProjectModalComponent implements AfterViewInit, OnDestroy {
  private readonly scrollLock = inject(ScrollLockService);
  private readonly closeButton =
    viewChild.required<ElementRef<HTMLButtonElement>>('closeButton');

  readonly project = input.required<Project>();
  readonly position = input('');
  readonly previousTitle = input('');
  readonly nextTitle = input('');
  /** Alterna entre duas classes para reiniciar a animação ao trocar de projeto. */
  readonly animation = input<'in-a' | 'in-b'>('in-a');

  readonly closed = output<void>();
  readonly previousRequested = output<void>();
  readonly nextRequested = output<void>();

  protected readonly stackLabels = STACK_LABELS;

  constructor() {
    this.scrollLock.lock();
  }

  ngAfterViewInit(): void {
    this.closeButton().nativeElement.focus();
  }

  ngOnDestroy(): void {
    this.scrollLock.unlock();
  }

  close(): void {
    this.closed.emit();
  }

  previous(): void {
    this.previousRequested.emit();
  }

  next(): void {
    this.nextRequested.emit();
  }
}
