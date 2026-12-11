import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PROJECTS } from '@core/data/projects';
import { Project } from '@core/models/project';
import { ProjectCardComponent } from './project-card.component';

describe('ProjectCardComponent', () => {
  let fixture: ComponentFixture<ProjectCardComponent>;

  const render = (project: Project, featured = false) => {
    fixture = TestBed.createComponent(ProjectCardComponent);
    fixture.componentRef.setInput('project', project);
    fixture.componentRef.setInput('featured', featured);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  const withLinks = PROJECTS.find(p => p.site && p.repo)!;
  const withoutLinks: Project = { ...withLinks, site: '', repo: '' };

  it('mostra título, stack, contexto, resumo e etiquetas', () => {
    const card = render(withLinks);

    expect(card.querySelector('.card__title')?.textContent).toBe(
      withLinks.title
    );
    expect(card.querySelector('.card__stack')?.textContent).toContain(
      'Fullstack'
    );
    expect(card.querySelector('.card__context')?.textContent).toBe(
      withLinks.context
    );
    expect(card.querySelectorAll('.tag').length).toBe(withLinks.tags.length);
    expect(card.querySelector('img')?.getAttribute('alt')).toBe(
      `Tela do projeto ${withLinks.title}`
    );
  });

  it('avisa que quer abrir os detalhes ao ser clicado', () => {
    const card = render(withLinks);
    const opened = jasmine.createSpy();
    fixture.componentInstance.opened.subscribe(opened);

    const button = card.querySelector('.card__hit') as HTMLButtonElement;
    button.click();

    expect(button.getAttribute('aria-label')).toBe(
      `Ver detalhes do projeto ${withLinks.title}`
    );
    expect(opened).toHaveBeenCalledTimes(1);
  });

  it('no card comum mostra apenas a seta', () => {
    const card = render(withLinks);

    expect(card.querySelector('.card__arrow')).not.toBeNull();
    expect(card.querySelector('.card__links')).toBeNull();
    expect(card.querySelector('.card__peek')?.textContent).toBe('Ver detalhes');
  });

  it('no destaque mostra os atalhos para o site e o código', () => {
    const card = render(withLinks, true);
    const links = [
      ...card.querySelectorAll('.card__links a'),
    ] as HTMLAnchorElement[];

    expect(card.querySelector('.card')?.classList).toContain('card--featured');
    expect(links.map(l => l.getAttribute('href'))).toEqual([
      withLinks.site,
      withLinks.repo,
    ]);
    expect(card.querySelector('.card__peek')?.textContent).toBe(
      'Ver detalhes do projeto'
    );
  });

  it('no destaque omite os atalhos que o projeto não tem', () => {
    const card = render(withoutLinks, true);
    expect(card.querySelectorAll('.card__links a').length).toBe(0);
  });
});
