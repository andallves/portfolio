import { ComponentFixture, TestBed } from '@angular/core/testing';
import { projects } from '@core/data/projects-info';
import { Stack } from '@core/models/entities/card-project';

import { ProjectsComponent } from 'src/app/features/projects/projects.component';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show all projects by default', () => {
    expect(component.activeFilter()).toBeNull();
    expect(component.visibleProjects()).toEqual(projects);
  });

  it('should include fullstack projects when filtering by frontend', () => {
    component.filter(Stack.frontend);

    const expected = projects.filter(
      p => p.stack === Stack.frontend || p.stack === Stack.fullstack
    );
    expect(component.visibleProjects()).toEqual(expected);
  });

  it('should show only fullstack projects when filtering by fullstack', () => {
    component.filter(Stack.fullstack);

    expect(
      component.visibleProjects().every(p => p.stack === Stack.fullstack)
    ).toBeTrue();
  });

  it('should show all projects again after "Ver todos"', () => {
    component.filter(Stack.backend);
    component.seeAllProjects();

    expect(component.visibleProjects()).toEqual(projects);
  });
});
