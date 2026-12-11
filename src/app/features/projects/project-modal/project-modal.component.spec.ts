import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PROJECTS } from '@core/data/projects';
import { Project } from '@core/models/project';
import { ScrollLockService } from '@core/services/scroll-lock.service';
import { ProjectModalComponent } from './project-modal.component';

describe('ProjectModalComponent', () => {
  let fixture: ComponentFixture<ProjectModalComponent>;
  let component: ProjectModalComponent;
  let lock: jasmine.SpyObj<ScrollLockService>;

  const withResult = PROJECTS.find(p => p.result && p.privateCode)!;
  const withRepo = PROJECTS.find(p => p.repo && p.site && !p.result)!;

  const element = () => fixture.nativeElement as HTMLElement;
  const query = <T extends Element = HTMLElement>(selector: string) =>
    element().querySelector(selector) as T;
  const press = (key: string) =>
    document.dispatchEvent(new KeyboardEvent('keydown', { key }));

  const render = (project: Project) => {
    lock = jasmine.createSpyObj<ScrollLockService>(['lock', 'unlock']);
    TestBed.configureTestingModule({
      providers: [{ provide: ScrollLockService, useValue: lock }],
    });
    fixture = TestBed.createComponent(ProjectModalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('project', project);
    fixture.componentRef.setInput('position', '2 de 9');
    fixture.componentRef.setInput('previousTitle', 'Anterior');
    fixture.componentRef.setInput('nextTitle', 'Seguinte');
    fixture.detectChanges();
  };

  it('é um diálogo acessível com o título do projeto', () => {
    render(withResult);
    const dialog = query('[role="dialog"]');

    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-labelledby')).toBe('project-title');
    expect(query('#project-title').textContent?.trim()).toBe(withResult.title);
    expect(query('.panel__position').textContent).toBe('2 de 9');
  });

  it('mostra desafio, entregas, decisões, stack e resultado', () => {
    render(withResult);

    expect(element().textContent).toContain(withResult.challenge);
    expect(element().querySelectorAll('.checklist li').length).toBe(
      withResult.did.length + withResult.decisions.length
    );
    expect(element().querySelectorAll('.panel__aside .tag').length).toBe(
      withResult.tech.length
    );
    expect(query('.panel__result').textContent).toContain(withResult.result);
    expect(query('.panel__note').textContent).toContain(
      'repositório institucional'
    );
  });

  it('mostra links para site e código quando existem', () => {
    render(withRepo);
    const links = [
      ...element().querySelectorAll('.panel__actions a'),
    ] as HTMLAnchorElement[];

    expect(links.map(l => l.getAttribute('href'))).toEqual([
      withRepo.site,
      withRepo.repo,
    ]);
    expect(query('.panel__result')).toBeNull();
    expect(query('.panel__note')).toBeNull();
  });

  it('esconde o selo "No ar" e o botão do site quando não há site', () => {
    render({ ...withRepo, site: '' });

    expect(element().textContent).not.toContain('No ar');
    expect(element().textContent).not.toContain('Abrir site');
  });

  it('trava a rolagem ao abrir, foca o botão fechar e destrava ao sair', () => {
    render(withRepo);

    expect(lock.lock).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(query('.panel__close'));

    fixture.destroy();
    expect(lock.unlock).toHaveBeenCalledTimes(1);
  });

  it('pede para fechar pelo botão, pelo fundo e pelo Esc', () => {
    render(withRepo);
    const closed = jasmine.createSpy();
    component.closed.subscribe(closed);

    query<HTMLButtonElement>('.panel__close').click();
    query<HTMLButtonElement>('.modal__backdrop').click();
    press('Escape');

    expect(closed).toHaveBeenCalledTimes(3);
  });

  it('navega entre projetos pelos botões e pelas setas do teclado', () => {
    render(withRepo);
    const previous = jasmine.createSpy();
    const next = jasmine.createSpy();
    component.previousRequested.subscribe(previous);
    component.nextRequested.subscribe(next);

    const [prevButton, nextButton] = [
      ...element().querySelectorAll('.nav-btn'),
    ] as HTMLButtonElement[];
    prevButton.click();
    nextButton.click();
    press('ArrowLeft');
    press('ArrowRight');

    expect(prevButton.textContent).toContain('Anterior');
    expect(nextButton.textContent).toContain('Seguinte');
    expect(previous).toHaveBeenCalledTimes(2);
    expect(next).toHaveBeenCalledTimes(2);
  });

  it('aplica a classe de animação recebida', () => {
    render(withRepo);
    fixture.componentRef.setInput('animation', 'in-b');
    fixture.detectChanges();

    expect(query('.panel').classList).toContain('in-b');
  });
});
