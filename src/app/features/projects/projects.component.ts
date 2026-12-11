import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { PROJECTS } from '@core/data/projects';
import { RevealDirective } from '@core/directives/reveal.directive';
import { ProjectFilter } from '@core/models/project';
import { countProjects, filterProjects } from '@core/utils/project-filter';
import { wrapIndex } from '@core/utils/wrap-index';
import { ProjectCardComponent } from './project-card/project-card.component';
import { ProjectModalComponent } from './project-modal/project-modal.component';

type Animation = 'in-a' | 'in-b';

const flip = (animation: Animation): Animation =>
  animation === 'in-a' ? 'in-b' : 'in-a';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective, ProjectCardComponent, ProjectModalComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  readonly filter = signal<ProjectFilter>('all');
  readonly openIndex = signal<number | null>(null);
  readonly gridAnimation = signal<Animation | ''>('');
  readonly modalAnimation = signal<Animation>('in-a');

  protected readonly filters = (
    [
      ['all', 'Todos'],
      ['fullstack', 'Fullstack'],
      ['frontend', 'Frontend'],
    ] as const
  ).map(([key, label]) => ({
    key,
    label,
    count: countProjects(PROJECTS, key),
  }));

  readonly shown = computed(() => filterProjects(PROJECTS, this.filter()));
  readonly featured = computed(() => this.shown()[0]);
  readonly rest = computed(() => this.shown().slice(1));

  readonly openProject = computed(() => {
    const index = this.openIndex();
    return index === null ? null : this.shown()[index];
  });

  readonly position = computed(
    () => `${(this.openIndex() ?? 0) + 1} de ${this.shown().length}`
  );

  readonly previousTitle = computed(() => this.neighbour(-1));
  readonly nextTitle = computed(() => this.neighbour(1));

  selectFilter(filter: ProjectFilter): void {
    if (filter === this.filter()) return;
    this.filter.set(filter);
    this.gridAnimation.update(current => flip(current || 'in-b'));
  }

  open(index: number): void {
    this.openIndex.set(index);
    this.modalAnimation.update(flip);
  }

  close(): void {
    this.openIndex.set(null);
  }

  move(step: number): void {
    const index = this.openIndex();
    if (index === null) return;
    this.open(wrapIndex(index + step, this.shown().length));
  }

  private neighbour(step: number): string {
    const projects = this.shown();
    const index = wrapIndex((this.openIndex() ?? 0) + step, projects.length);
    return projects[index].title;
  }
}
