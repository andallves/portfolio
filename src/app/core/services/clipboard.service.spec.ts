import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ClipboardService } from './clipboard.service';

describe('ClipboardService', () => {
  const setup = (clipboard?: Partial<Clipboard>) => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: DOCUMENT,
          useValue: { defaultView: { navigator: { clipboard } } },
        },
      ],
    });
    return TestBed.inject(ClipboardService);
  };

  it('copia o texto e confirma', async () => {
    const writeText = jasmine.createSpy().and.resolveTo();
    const service = setup({ writeText });

    expect(await service.copy('oi')).toBeTrue();
    expect(writeText).toHaveBeenCalledWith('oi');
  });

  it('retorna false quando a cópia falha', async () => {
    const service = setup({
      writeText: () => Promise.reject(new Error('negado')),
    });

    expect(await service.copy('oi')).toBeFalse();
  });

  it('retorna false quando não há área de transferência', async () => {
    const service = setup(undefined);

    expect(await service.copy('oi')).toBeFalse();
  });
});
