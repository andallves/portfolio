import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ScrollProgressService } from '@core/services/scroll-progress.service';
import { BackToTopComponent, RING_LENGTH } from './back-to-top.component';

describe('BackToTopComponent', () => {
  const progress = signal(0);

  const render = () => {
    TestBed.configureTestingModule({
      providers: [{ provide: ScrollProgressService, useValue: { progress } }],
    });
    const fixture = TestBed.createComponent(BackToTopComponent);
    fixture.detectChanges();
    const link = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    const bar = fixture.nativeElement.querySelector(
      '.to-top__bar'
    ) as SVGCircleElement;
    return { fixture, link, bar };
  };

  beforeEach(() => progress.set(0));

  it('fica escondido no topo da página e aponta para o início', () => {
    const { link, bar } = render();

    expect(link.getAttribute('href')).toBe('#home');
    expect(link.classList).not.toContain('to-top--visible');
    expect(Number(bar.getAttribute('stroke-dashoffset'))).toBeCloseTo(
      RING_LENGTH
    );
  });

  it('aparece ao rolar e preenche o anel conforme a leitura', () => {
    const { fixture, link, bar } = render();

    progress.set(0.5);
    fixture.detectChanges();

    expect(link.classList).toContain('to-top--visible');
    expect(Number(bar.getAttribute('stroke-dashoffset'))).toBeCloseTo(
      RING_LENGTH / 2
    );
  });
});
