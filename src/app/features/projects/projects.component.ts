import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Icon } from '@core/models/entities/icon';
import { Stack } from '@core/models/entities/card-project';
import { ButtonDefaultComponent } from '@shared/components/button-default/button-default.component';
import { HeadingComponent } from '@shared/components/heading/heading.component';
import { CarouselComponent } from 'src/app/features/projects/components/carousel/carousel.component';
import { ProjectService } from '@core/services/project.service';
import { ButtonSecondaryComponent } from '@shared/components/button-secondary/button-secondary.component';
import {
  backendIcon,
  frontendIcon,
  fullstackIcon,
  projectIcon,
} from '@core/data/icons';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    ButtonDefaultComponent,
    CarouselComponent,
    HeadingComponent,
    ButtonSecondaryComponent,
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  protected readonly Stack = Stack;
  protected readonly projectIcon: Icon = projectIcon;
  protected readonly frontendIcon: Icon = frontendIcon;
  protected readonly backendIcon: Icon = backendIcon;
  protected readonly fullstackIcon: Icon = fullstackIcon;

  private readonly projectService = inject(ProjectService);

  private readonly projects = toSignal(this.projectService.getProjects(), {
    initialValue: [],
  });

  /** Stack selecionada; `null` exibe todos os projetos. */
  readonly activeFilter = signal<Stack | null>(null);

  readonly visibleProjects = computed(() => {
    const stack = this.activeFilter();
    const projects = this.projects();
    return stack
      ? this.projectService.filterByStack(projects, stack)
      : projects;
  });

  filter(stack: Stack): void {
    this.activeFilter.set(stack);
  }

  seeAllProjects(): void {
    this.activeFilter.set(null);
  }
}
