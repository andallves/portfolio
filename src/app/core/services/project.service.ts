import { Injectable } from '@angular/core';
import { CardProject, Stack } from '@core/models/entities/card-project';
import { projects } from '@core/data/projects-info';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private readonly projects$: Observable<CardProject[]> = of(projects);

  getProjects(): Observable<CardProject[]> {
    return this.projects$;
  }

  /**
   * Filtra os projetos pela stack. Projetos fullstack aparecem tanto no
   * filtro de frontend quanto no de backend.
   */
  filterByStack(list: CardProject[], stack: Stack): CardProject[] {
    return list.filter(
      project => project.stack === stack || project.stack === Stack.fullstack
    );
  }
}
