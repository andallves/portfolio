import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_GROUPS } from '@core/data/skills';
import { Skill } from '@core/models/skill';

/** Duplica a lista para o loop infinito não ter emenda visível. */
export const loop = (skills: Skill[]) => [...skills, ...skills];

const allSkills = SKILL_GROUPS.flatMap(group => group.skills);
const half = Math.ceil(allSkills.length / 2);

@Component({
  selector: 'app-tech-marquee',
  templateUrl: './tech-marquee.component.html',
  styleUrl: './tech-marquee.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechMarqueeComponent {
  protected readonly rows = [
    { reverse: false, skills: loop(allSkills.slice(0, half)) },
    { reverse: true, skills: loop(allSkills.slice(half)) },
  ];
}
