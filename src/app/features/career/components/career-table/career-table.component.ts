import {
  Component,
  inject,
  input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser, NgClass } from '@angular/common';
import {
  animate,
  keyframes,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { Experience } from '@core/models/entities/trajectory';
import { ScrollClassDirective } from '@core/directives/scroll-class.directive';

@Component({
  selector: 'app-career-table',
  standalone: true,
  imports: [NgClass, ScrollClassDirective],
  templateUrl: './career-table.component.html',
  styleUrl: './career-table.component.scss',
  animations: [
    trigger('flipAnimation', [
      transition('* => *', [
        animate(
          '600ms ease-in-out',
          keyframes([
            style({ transform: 'rotateY(0deg)', offset: 0 }),
            style({ transform: 'rotateY(90deg)', offset: 0.45 }),
            style({ transform: 'rotateY(90deg)', offset: 0.55 }), // pausa trocando o conteúdo
            style({ transform: 'rotateY(0deg)', offset: 1 }),
          ])
        ),
      ]),
    ]),
  ],
})
export class CareerTableComponent implements OnInit, OnDestroy {
  /** Metade da animação de flip: momento em que o card está "de lado". */
  private static readonly SWAP_DELAY_MS = 300;

  experiences = input.required<Experience[]>();

  /** Desativa o flip quando o usuário prefere menos movimento. */
  protected readonly reduceMotion =
    isPlatformBrowser(inject(PLATFORM_ID)) &&
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  activeExperience: Experience = {} as Experience;
  activeExperienceId = '';
  private pendingExperienceId: string | null = null;
  private swapTimeout: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    // Exibe a primeira experiência imediatamente (sem depender da animação),
    // garantindo conteúdo também no HTML pré-renderizado.
    const [firstExperience] = this.experiences();
    if (firstExperience) {
      this.activeExperience = firstExperience;
      this.activeExperienceId = firstExperience.id;
    }
  }

  ngOnDestroy(): void {
    this.clearSwapTimeout();
  }

  setActiveExperience(id: string): void {
    if (id === this.activeExperienceId) return;

    this.pendingExperienceId = id;
    this.activeExperienceId = id;
  }

  onFlipStart(): void {
    const id = this.pendingExperienceId;
    if (!id) return;

    // Troca o conteúdo no meio do flip, quando o card não está visível.
    this.clearSwapTimeout();
    this.swapTimeout = setTimeout(
      () => {
        const next = this.experiences().find(e => e.id === id);
        if (next) this.activeExperience = next;
        this.swapTimeout = null;
      },
      this.reduceMotion ? 0 : CareerTableComponent.SWAP_DELAY_MS
    );
  }

  onFlipDone(): void {
    this.pendingExperienceId = null;
  }

  private clearSwapTimeout(): void {
    if (this.swapTimeout !== null) {
      clearTimeout(this.swapTimeout);
      this.swapTimeout = null;
    }
  }
}
