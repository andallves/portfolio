import { PROJECTS } from '@core/data/projects';
import { countProjects, filterProjects, matchesFilter } from './project-filter';

describe('project-filter', () => {
  const [fullstack] = PROJECTS.filter(p => p.stack === 'fullstack');

  it('aceita qualquer projeto no filtro "all"', () => {
    expect(matchesFilter(fullstack, 'all')).toBeTrue();
  });

  it('compara a stack do projeto com o filtro', () => {
    expect(matchesFilter(fullstack, 'fullstack')).toBeTrue();
    expect(matchesFilter(fullstack, 'frontend')).toBeFalse();
  });

  it('filtra e conta os projetos por stack', () => {
    const frontend = filterProjects(PROJECTS, 'frontend');

    expect(frontend.every(p => p.stack === 'frontend')).toBeTrue();
    expect(countProjects(PROJECTS, 'frontend')).toBe(frontend.length);
    expect(countProjects(PROJECTS, 'all')).toBe(PROJECTS.length);
    expect(
      countProjects(PROJECTS, 'frontend') + countProjects(PROJECTS, 'fullstack')
    ).toBe(PROJECTS.length);
  });
});
