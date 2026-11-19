import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Brain, LucideAngularModule } from 'lucide-angular';

const SMALL_SCREEN = 480;
const MEDIUM_SCREEN = 768;
const LARGE_SCREEN = 991;

interface BrainParticle {
  left: number;
  top: number;
  style: Record<string, string>;
}

@Component({
  selector: 'app-background',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './background.component.html',
  styleUrl: './background.component.scss',
  host: {
    'aria-hidden': 'true',
    // As partículas são aleatórias e a quantidade depende da largura da tela,
    // então o HTML do servidor nunca bate com o do cliente.
    ngSkipHydration: 'true',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackgroundComponent implements OnInit {
  readonly brainIcon = Brain;
  readonly brainColor = '#0FB5C8';

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly brainParticles = signal<BrainParticle[]>([]);

  ngOnInit(): void {
    this.updateParticles();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateParticles();
  }

  /** Regera as partículas apenas quando a quantidade ideal muda. */
  private updateParticles(): void {
    const count = this.particleCountForScreen();
    if (count === this.brainParticles().length) return;

    // Valores aleatórios são gerados uma única vez por partícula, e não a
    // cada ciclo de detecção de mudanças.
    this.brainParticles.set(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        style: {
          '--translateY': `${Math.random() * 100 + 5}px`,
          '--duration': `${Math.random() * 5 + 10}s`,
        },
      }))
    );
  }

  private particleCountForScreen(): number {
    if (!this.isBrowser) return 8;

    const screen = window.innerWidth;
    if (screen < SMALL_SCREEN) return 8;
    if (screen < MEDIUM_SCREEN) return 12;
    if (screen < LARGE_SCREEN) return 16;
    return 20;
  }
}
