import { Component, PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  FakeIntersectionObserver,
  installFakeIntersectionObserver,
  removeIntersectionObserver,
} from '@testing/fake-intersection-observer';
import { RevealDirective } from './reveal.directive';

@Component({
  imports: [RevealDirective],
  template: '<p appReveal>conteúdo</p>',
})
class HostComponent {}

describe('RevealDirective', () => {
  let restore: () => void;

  const render = () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return {
      fixture,
      element: fixture.nativeElement.querySelector('p') as HTMLElement,
    };
  };

  beforeEach(() => (restore = installFakeIntersectionObserver()));
  afterEach(() => restore());

  it('mostra o elemento quando ele entra na tela e para de observar', () => {
    const { element } = render();
    const observer = FakeIntersectionObserver.last;

    expect(observer.observed).toEqual([element]);
    expect(element.classList).not.toContain('is-visible');

    observer.trigger([{ isIntersecting: false }]);
    expect(element.classList).not.toContain('is-visible');

    observer.trigger([{ isIntersecting: true }]);
    expect(element.classList).toContain('is-visible');
    expect(observer.disconnected).toBeTrue();
  });

  it('desconecta o observador ao destruir', () => {
    const { fixture } = render();
    fixture.destroy();
    expect(FakeIntersectionObserver.last.disconnected).toBeTrue();
  });

  it('mostra direto quando não há IntersectionObserver', () => {
    const restoreMissing = removeIntersectionObserver();
    const { element } = render();
    restoreMissing();
    expect(element.classList).toContain('is-visible');
  });

  it('não mexe no elemento durante a renderização no servidor', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const { element } = render();
    expect(element.classList).not.toContain('is-visible');
    expect(FakeIntersectionObserver.instances.length).toBe(0);
  });
});
