import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { EXPERIENCES } from '@core/data/experiences';
import { RevealDirective } from '@core/directives/reveal.directive';

@Component({
  selector: 'app-career',
  imports: [RevealDirective],
  templateUrl: './career.component.html',
  styleUrl: './career.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CareerComponent {
  protected readonly experiences = EXPERIENCES;
  private readonly expanded = signal<ReadonlySet<string>>(new Set());

  isExpanded(id: string): boolean {
    return this.expanded().has(id);
  }

  toggle(id: string): void {
    this.expanded.update(current => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }
}
