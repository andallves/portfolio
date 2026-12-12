import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MOBILE_NAV_ITEMS, NAV_ITEMS } from '@core/data/navigation';
import { ActiveSectionService } from '@core/services/active-section.service';
import { ScrollLockService } from '@core/services/scroll-lock.service';
import { ScrollProgressService } from '@core/services/scroll-progress.service';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  const active = signal('home');
  const progress = signal(0);
  let fixture: ComponentFixture<HeaderComponent>;
  let lock: jasmine.SpyObj<ScrollLockService>;

  const query = <T extends Element>(selector: string) =>
    fixture.nativeElement.querySelector(selector) as T;
  const queryAll = (selector: string) =>
    [...fixture.nativeElement.querySelectorAll(selector)] as HTMLElement[];
  const toggle = () => query<HTMLButtonElement>('.nav__toggle');

  beforeEach(() => {
    active.set('home');
    progress.set(0);
    lock = jasmine.createSpyObj<ScrollLockService>(['lock', 'unlock']);
    TestBed.configureTestingModule({
      providers: [
        { provide: ActiveSectionService, useValue: { active } },
        { provide: ScrollProgressService, useValue: { progress } },
        { provide: ScrollLockService, useValue: lock },
      ],
    });
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
  });

  it('lista as seções e o atalho para contato', () => {
    const links = queryAll('.nav__link');

    expect(links.map(l => l.textContent?.trim())).toEqual(
      NAV_ITEMS.map(i => i.label)
    );
    expect(links.map(l => l.getAttribute('href'))).toEqual(
      NAV_ITEMS.map(i => `#${i.id}`)
    );
    expect(query('.nav__cta').getAttribute('href')).toBe('#contact');
  });

  it('destaca o link da seção ativa', () => {
    active.set('projects');
    fixture.detectChanges();

    const current = queryAll('.nav__link--active');
    expect(current.length).toBe(1);
    expect(current[0].textContent?.trim()).toBe('Projetos');
    expect(current[0].getAttribute('aria-current')).toBe('true');
  });

  it('mostra o progresso da leitura na barra do menu', () => {
    progress.set(0.25);
    fixture.detectChanges();
    expect(query<HTMLElement>('.nav__progress').style.transform).toBe(
      'scaleX(0.25)'
    );
  });

  it('abre e fecha o menu mobile pelo botão, travando a rolagem', () => {
    toggle().click();
    fixture.detectChanges();

    expect(query('.sheet').classList).toContain('sheet--open');
    expect(toggle().getAttribute('aria-expanded')).toBe('true');
    expect(toggle().getAttribute('aria-label')).toBe('Fechar menu');
    expect(queryAll('.sheet__link').length).toBe(MOBILE_NAV_ITEMS.length);
    expect(lock.lock).toHaveBeenCalledTimes(1);

    toggle().click();
    fixture.detectChanges();

    expect(query('.sheet').classList).not.toContain('sheet--open');
    expect(query('.sheet').hasAttribute('inert')).toBeTrue();
    expect(toggle().getAttribute('aria-label')).toBe('Abrir menu');
    expect(lock.unlock).toHaveBeenCalledTimes(1);
  });

  it('fecha o menu ao escolher uma seção', () => {
    toggle().click();
    fixture.detectChanges();

    const link = queryAll('.sheet__link')[1];
    link.addEventListener('click', e => e.preventDefault());
    link.click();
    fixture.detectChanges();

    expect(query('.sheet').classList).not.toContain('sheet--open');
  });

  it('fecha o menu com Esc e ignora Esc com o menu fechado', () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(lock.unlock).not.toHaveBeenCalled();

    toggle().click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(query('.sheet').classList).not.toContain('sheet--open');
    expect(lock.unlock).toHaveBeenCalledTimes(1);
  });
});
