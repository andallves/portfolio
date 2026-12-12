import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  FakeIntersectionObserver,
  installFakeIntersectionObserver,
  removeIntersectionObserver,
} from '@testing/fake-intersection-observer';
import { ActiveSectionService } from './active-section.service';

describe('ActiveSectionService', () => {
  let restore: () => void;
  let sections: HTMLElement[];

  beforeEach(() => {
    restore = installFakeIntersectionObserver();
    sections = ['home', 'about'].map(id => {
      const el = document.createElement('section');
      el.id = id;
      document.body.appendChild(el);
      return el;
    });
  });

  afterEach(() => {
    restore();
    sections.forEach(el => el.remove());
  });

  it('começa na seção inicial', () => {
    expect(TestBed.inject(ActiveSectionService).active()).toBe('home');
  });

  it('observa as seções existentes e marca a que entrou na tela', () => {
    const service = TestBed.inject(ActiveSectionService);
    service.track(['home', 'about', 'inexistente']);

    const observer = FakeIntersectionObserver.last;
    expect(observer.observed).toEqual(sections);

    observer.trigger([
      { isIntersecting: false, target: sections[0] },
      { isIntersecting: true, target: sections[1] },
    ]);
    expect(service.active()).toBe('about');
  });

  it('mantém a seção atual quando nenhuma entra na tela', () => {
    const service = TestBed.inject(ActiveSectionService);
    service.onIntersect([{ isIntersecting: false, target: sections[1] }]);
    expect(service.active()).toBe('home');
  });

  it('recria o observador e o desconecta ao ser destruído', () => {
    const service = TestBed.inject(ActiveSectionService);
    service.track(['home']);
    const first = FakeIntersectionObserver.last;
    service.track(['home']);
    expect(first.disconnected).toBeTrue();

    TestBed.resetTestingModule();
    expect(FakeIntersectionObserver.last.disconnected).toBeTrue();
  });

  it('não faz nada sem IntersectionObserver', () => {
    const restoreMissing = removeIntersectionObserver();
    const service = TestBed.inject(ActiveSectionService);
    service.track(['home']);
    restoreMissing();
    expect(FakeIntersectionObserver.instances.length).toBe(0);
  });

  it('não observa nada no servidor', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    TestBed.inject(ActiveSectionService).track(['home']);
    expect(FakeIntersectionObserver.instances.length).toBe(0);
  });
});
