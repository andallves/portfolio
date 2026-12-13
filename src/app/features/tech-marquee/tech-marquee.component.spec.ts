import { TestBed } from '@angular/core/testing';
import { SKILL_GROUPS } from '@core/data/skills';
import { TechMarqueeComponent, loop } from './tech-marquee.component';

describe('TechMarqueeComponent', () => {
  const total = SKILL_GROUPS.flatMap(g => g.skills).length;

  it('duplica a lista para o loop não ter emenda', () => {
    const skills = SKILL_GROUPS[0].skills;
    expect(loop(skills)).toEqual([...skills, ...skills]);
  });

  it('mostra todas as tecnologias em duas faixas de sentidos opostos', () => {
    const fixture = TestBed.createComponent(TechMarqueeComponent);
    fixture.detectChanges();
    const tracks = [
      ...fixture.nativeElement.querySelectorAll('.marquee__track'),
    ] as HTMLElement[];
    const items = fixture.nativeElement.querySelectorAll('.marquee__item');

    expect(tracks.length).toBe(2);
    expect(tracks[1].classList).toContain('marquee__track--reverse');
    expect(items.length).toBe(total * 2);
  });

  it('esconde as cópias dos leitores de tela', () => {
    const fixture = TestBed.createComponent(TechMarqueeComponent);
    fixture.detectChanges();
    const hidden = fixture.nativeElement.querySelectorAll(
      '.marquee__item[aria-hidden="true"]'
    );

    expect(hidden.length).toBe(total);
  });
});

describe('TechMarqueeComponent — descrição', () => {
  it('mostra a descrição da tecnologia ao passar o mouse e esconde ao sair', () => {
    const fixture = TestBed.createComponent(TechMarqueeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const item = el.querySelector('.marquee__item') as HTMLElement;
    const [first] = SKILL_GROUPS[0].skills;

    item.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    const tooltip = el.querySelector('[role="tooltip"]');
    expect(tooltip?.textContent).toContain(first.name);
    expect(tooltip?.textContent).toContain(first.description);

    item.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    expect(el.querySelector('[role="tooltip"]')).toBeNull();
  });

  it('só deixa focáveis os itens originais, não as cópias', () => {
    const fixture = TestBed.createComponent(TechMarqueeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;

    expect(el.querySelectorAll('.marquee__item[tabindex="0"]').length).toBe(
      SKILL_GROUPS.flatMap(g => g.skills).length
    );
  });
});
