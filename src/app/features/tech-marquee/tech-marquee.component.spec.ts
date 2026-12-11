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
