import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { STACK_LABELS } from '@core/data/projects';
import { Project } from '@core/models/project';
import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-project-card',
  imports: [IconComponent],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly featured = input(false);
  readonly opened = output<void>();

  protected readonly stackLabels = STACK_LABELS;

  open(): void {
    this.opened.emit();
  }
}
