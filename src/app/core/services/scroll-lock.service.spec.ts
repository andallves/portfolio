import { TestBed } from '@angular/core/testing';
import { ScrollLockService } from './scroll-lock.service';

describe('ScrollLockService', () => {
  let service: ScrollLockService;

  beforeEach(() => {
    service = TestBed.inject(ScrollLockService);
  });

  afterEach(() => (document.body.style.overflow = ''));

  it('trava a rolagem enquanto houver alguma sobreposição aberta', () => {
    service.lock();
    service.lock();
    service.unlock();
    expect(document.body.style.overflow).toBe('hidden');

    service.unlock();
    expect(document.body.style.overflow).toBe('');
  });

  it('ignora destravas a mais', () => {
    service.unlock();
    service.lock();
    expect(document.body.style.overflow).toBe('hidden');
  });
});
