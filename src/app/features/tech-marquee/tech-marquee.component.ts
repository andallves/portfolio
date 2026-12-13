import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { SKILL_GROUPS } from '@core/data/skills';
import { Skill } from '@core/models/skill';

/** Duplica a lista para o loop infinito não ter emenda visível. */
export const loop = (skills: Skill[]) => [...skills, ...skills];

const allSkills = SKILL_GROUPS.flatMap(group => group.skills);
const half = Math.ceil(allSkills.length / 2);

/** Metade da largura máxima do tooltip (320px) + respiro das bordas. */
const TOOLTIP_HALF = 172;

interface ActiveSkill {
  skill: Skill;
  /** Centro horizontal do item, relativo ao host. */
  x: number;
  /** Topo do item, relativo ao host. */
  y: number;
}

@Component({
  selector: 'app-tech-marquee',
  templateUrl: './tech-marquee.component.html',
  styleUrl: './tech-marquee.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechMarqueeComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly rows = [
    { reverse: false, skills: loop(allSkills.slice(0, half)) },
    { reverse: true, skills: loop(allSkills.slice(half)) },
  ];

  protected readonly active = signal<ActiveSkill | null>(null);

  protected show(skill: Skill, event: Event): void {
    const item = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const host = this.host.nativeElement.getBoundingClientRect();
    const x = item.left + item.width / 2 - host.left;
    const min = Math.min(TOOLTIP_HALF, host.width / 2);

    this.active.set({
      skill,
      x: Math.min(Math.max(x, min), host.width - min),
      y: item.top - host.top,
    });
  }

  protected hide(): void {
    this.active.set(null);
  }
}
