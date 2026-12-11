import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PROJECTS } from '@core/data/projects';
import { filterProjects } from '@core/utils/project-filter';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  let component: ProjectsComponent;

  const element = () => fixture.nativeElement as HTMLElement;
  const filterButtons = () =>
    [...element().querySelectorAll('.filters__btn')] as HTMLButtonElement[];
  const cards = () => element().querySelectorAll('app-project-card');
  const modal = () => element().querySelector('app-project-modal');

  const click = (el: Element) => {
    (el as HTMLElement).click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => (document.body.style.overflow = ''));

  it('mostra todos os projetos, com o primeiro em destaque', () => {
    expect(cards().length).toBe(PROJECTS.length);
    expect(element().querySelector('.grid__featured')?.textContent).toContain(
      PROJECTS[0].title
    );
  });

  it('mostra os filtros com a quantidade de cada um', () => {
    const labels = filterButtons().map(b =>
      b.textContent?.replace(/\s+/g, ' ').trim()
    );
    const count = (stack: 'fullstack' | 'frontend') =>
      filterProjects(PROJECTS, stack).length;

    expect(labels).toEqual([
      `Todos ${PROJECTS.length}`,
      `Fullstack ${count('fullstack')}`,
      `Frontend ${count('frontend')}`,
    ]);
    expect(filterButtons()[0].getAttribute('aria-pressed')).toBe('true');
  });

  it('filtra por stack e reinicia a animação da grade', () => {
    click(filterButtons()[2]);

    const frontend = filterProjects(PROJECTS, 'frontend');
    expect(cards().length).toBe(frontend.length);
    expect(filterButtons()[2].classList).toContain('filters__btn--active');
    expect(element().querySelector('.grid')?.classList).toContain('in-a');

    click(filterButtons()[1]);
    expect(element().querySelector('.grid')?.classList).toContain('in-b');
  });

  it('não refaz a animação ao clicar no filtro já ativo', () => {
    click(filterButtons()[0]);
    expect(component.gridAnimation()).toBe('');
  });

  it('abre o modal do projeto clicado e mostra a posição', () => {
    click(element().querySelectorAll('.card__hit')[2]);

    expect(modal()).not.toBeNull();
    expect(component.openProject()).toBe(PROJECTS[2]);
    expect(component.position()).toBe(`3 de ${PROJECTS.length}`);
    expect(component.previousTitle()).toBe(PROJECTS[1].title);
    expect(component.nextTitle()).toBe(PROJECTS[3].title);
  });

  it('abre o destaque pelo índice zero', () => {
    click(element().querySelector('.grid__featured .card__hit')!);
    expect(component.openProject()).toBe(PROJECTS[0]);
    expect(component.previousTitle()).toBe(PROJECTS.at(-1)!.title);
  });

  it('navega entre os projetos dando a volta nas pontas e alternando a animação', () => {
    component.open(PROJECTS.length - 1);
    const animation = component.modalAnimation();

    component.move(1);
    expect(component.openIndex()).toBe(0);
    expect(component.modalAnimation()).not.toBe(animation);

    component.move(-1);
    expect(component.openIndex()).toBe(PROJECTS.length - 1);
  });

  it('navega pelos botões do modal', () => {
    component.open(0);
    fixture.detectChanges();

    click(element().querySelectorAll('.nav-btn')[1]);
    expect(component.openIndex()).toBe(1);

    click(element().querySelectorAll('.nav-btn')[0]);
    expect(component.openIndex()).toBe(0);
  });

  it('fecha o modal', () => {
    component.open(0);
    fixture.detectChanges();

    click(element().querySelector('.panel__close')!);

    expect(modal()).toBeNull();
    expect(component.openProject()).toBeNull();
  });

  it('ignora a navegação com o modal fechado', () => {
    component.move(1);
    expect(component.openIndex()).toBeNull();
  });
});
