import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CardProject, Stack } from '@core/models/entities/card-project';
import { projects } from '@core/data/projects-info';

import { ProjectService } from './project.service';

describe('ProjectService', () => {
  let service: ProjectService;

  const makeProject = (id: number, stack: Stack) =>
    ({ id, stack }) as CardProject;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all projects', async () => {
    expect(await firstValueFrom(service.getProjects())).toEqual(projects);
  });

  it('should filter by stack keeping fullstack projects', () => {
    const list = [
      makeProject(1, Stack.frontend),
      makeProject(2, Stack.backend),
      makeProject(3, Stack.fullstack),
    ];

    expect(service.filterByStack(list, Stack.frontend).map(p => p.id)).toEqual([
      1, 3,
    ]);
    expect(service.filterByStack(list, Stack.backend).map(p => p.id)).toEqual([
      2, 3,
    ]);
    expect(service.filterByStack(list, Stack.fullstack).map(p => p.id)).toEqual(
      [3]
    );
  });
});
