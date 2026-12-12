import { DOCUMENT } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ScrollProgressService } from './scroll-progress.service';

describe('ScrollProgressService', () => {
  const root = { scrollHeight: 2000, clientHeight: 1000, scrollTop: 0 };
  let listeners: Record<string, () => void>;
  let removed: string[];

  const setup = (platform = 'browser') => {
    listeners = {};
    removed = [];
    TestBed.configureTestingModule({
      providers: [
        { provide: PLATFORM_ID, useValue: platform },
        {
          provide: DOCUMENT,
          useValue: {
            documentElement: root,
            defaultView: {
              addEventListener: (name: string, fn: () => void) =>
                (listeners[name] = fn),
              removeEventListener: (name: string) => removed.push(name),
            },
          },
        },
      ],
    });
    return TestBed.inject(ScrollProgressService);
  };

  beforeEach(() => Object.assign(root, { scrollHeight: 2000, scrollTop: 0 }));

  it('acompanha a rolagem da página', () => {
    const service = setup();
    expect(service.progress()).toBe(0);

    root.scrollTop = 500;
    listeners['scroll']();

    expect(service.progress()).toBe(0.5);
  });

  it('limita o progresso entre 0 e 1', () => {
    const service = setup();
    root.scrollTop = 5000;
    expect(service.measure()).toBe(1);
  });

  it('retorna 0 quando a página não rola', () => {
    const service = setup();
    root.scrollHeight = 1000;
    expect(service.measure()).toBe(0);
  });

  it('remove o listener ao ser destruído', () => {
    setup();
    TestBed.resetTestingModule();
    expect(removed).toEqual(['scroll']);
  });

  it('não escuta a rolagem no servidor', () => {
    const service = setup('server');
    expect(listeners['scroll']).toBeUndefined();
    expect(service.progress()).toBe(0);
  });
});
