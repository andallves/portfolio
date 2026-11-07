import { Injectable } from '@angular/core';
import { CardProject } from '@core/models/entities/card-project';
import { projects } from '@core/data/projects-info';
import { map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private readonly projects$: Observable<CardProject[]> = of(projects);

  getProjects(): Observable<CardProject[]> {
    return this.projects$;
  }

  filteredProjects(filterStack: string): Observable<CardProject[]> {
    return this.projects$.pipe(
      map(list =>
        list.filter(
          project =>
            project.stack === filterStack || project.stack === 'fullstack'
        )
      )
    );
  }
}
