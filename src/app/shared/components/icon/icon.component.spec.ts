import { TestBed } from '@angular/core/testing';
import { IconComponent } from './icon.component';
import { ICONS } from './icons';

describe('IconComponent', () => {
  const render = (name: keyof typeof ICONS, size?: number) => {
    const fixture = TestBed.createComponent(IconComponent);
    fixture.componentRef.setInput('name', name);
    if (size) fixture.componentRef.setInput('size', size);
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('svg') as SVGElement;
  };

  it('desenha os traços do ícone escolhido, oculto para leitores de tela', () => {
    const svg = render('check');

    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.querySelectorAll('path').length).toBe(ICONS.check.length);
    expect(svg.querySelector('path')?.getAttribute('d')).toBe(ICONS.check[0]);
  });

  it('aplica o tamanho informado', () => {
    const svg = render('mail', 24);
    expect(svg.getAttribute('width')).toBe('24');
    expect(svg.getAttribute('height')).toBe('24');
  });
});
