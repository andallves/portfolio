import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ARCHITECTURE_LAYERS } from '@core/data/architecture-layers';
import { ArchitectureStackComponent } from './architecture-stack.component';

describe('ArchitectureStackComponent', () => {
  let fixture: ComponentFixture<ArchitectureStackComponent>;
  let component: ArchitectureStackComponent;

  const layers = () =>
    [...fixture.nativeElement.querySelectorAll('.layer')] as HTMLElement[];

  beforeEach(() => {
    fixture = TestBed.createComponent(ArchitectureStackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('mostra as quatro camadas com nome e papel', () => {
    expect(layers().length).toBe(ARCHITECTURE_LAYERS.length);
    expect(layers()[0].textContent).toContain('Apresentação');
    expect(layers()[3].textContent).toContain('Infraestrutura');
  });

  it('só a camada do topo tem a luz que percorre', () => {
    expect(fixture.nativeElement.querySelectorAll('.layer__scan').length).toBe(
      1
    );
    expect(layers()[0].querySelector('.layer__scan')).not.toBeNull();
  });

  it('destaca a camada sob o mouse e esmaece as outras', () => {
    layers()[1].dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();

    expect(layers()[1].classList).toContain('layer--active');
    expect(layers()[0].classList).toContain('layer--dimmed');
    expect(layers()[1].classList).not.toContain('layer--dimmed');

    layers()[1].dispatchEvent(new Event('mouseleave'));
    fixture.detectChanges();

    expect(
      layers().some(l => l.classList.contains('layer--dimmed'))
    ).toBeFalse();
  });

  it('também responde ao foco pelo teclado', () => {
    layers()[2].dispatchEvent(new Event('focus'));
    fixture.detectChanges();
    expect(layers()[2].classList).toContain('layer--active');

    layers()[2].dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(layers()[2].classList).not.toContain('layer--active');
  });

  it('calcula profundidade e deslocamento inicial por camada', () => {
    expect(component.depth(0)).toBe(1);
    expect(component.depth(3)).toBeCloseTo(0.4);
    expect(component.openFrom(0)).toBe('126px');
    expect(component.openFrom(3)).toBe('-126px');
    expect(component.isDimmed(0)).toBeFalse();
  });
});
