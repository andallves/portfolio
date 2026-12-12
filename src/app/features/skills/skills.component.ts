import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_GROUPS } from '@core/data/skills';
import { RevealDirective } from '@core/directives/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  protected readonly groups = SKILL_GROUPS;
}
