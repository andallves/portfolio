import { Project, ProjectFilter } from '@core/models/project';

export const matchesFilter = (project: Project, filter: ProjectFilter) =>
  filter === 'all' || project.stack === filter;

export const filterProjects = (projects: Project[], filter: ProjectFilter) =>
  projects.filter(project => matchesFilter(project, filter));

export const countProjects = (projects: Project[], filter: ProjectFilter) =>
  filterProjects(projects, filter).length;
