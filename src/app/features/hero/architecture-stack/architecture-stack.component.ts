import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ARCHITECTURE_LAYERS } from '@core/data/architecture-layers';

const LAYER_HEIGHT = 84;

@Component({
  selector: 'app-architecture-stack',
  templateUrl: './architecture-stack.component.html',
  styleUrl: './architecture-stack.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArchitectureStackComponent {
  protected readonly layers = ARCHITECTURE_LAYERS;
  protected readonly active = signal<number | null>(null);

  activate(index: number): void {
    this.active.set(index);
  }

  reset(): void {
    this.active.set(null);
  }

  isDimmed(index: number): boolean {
    const active = this.active();
    return active !== null && active !== index;
  }

  /** Profundidade de 1 (topo) a 0.4 (base): controla a intensidade da cor. */
  depth(index: number): number {
    return 1 - index * 0.2;
  }

  /** Deslocamento inicial da camada na animação de abertura. */
  openFrom(index: number): string {
    return `${Math.round((1.5 - index) * LAYER_HEIGHT)}px`;
  }
}
