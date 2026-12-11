import { TestBed } from '@angular/core/testing';
import { SKILL_GROUPS } from '@core/data/skills';
import { SkillsComponent } from './skills.component';

describe('SkillsComponent', () => {
  it('agrupa as tecnologias e destaca as de uso diário', () => {
    const fixture = TestBed.createComponent(SkillsComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const all = SKILL_GROUPS.flatMap(g => g.skills);

    expect(element.querySelectorAll('.group').length).toBe(SKILL_GROUPS.length);
    expect(element.querySelectorAll('.chip').length).toBe(all.length);
    expect(element.querySelectorAll('.chip--daily').length).toBe(
      all.filter(s => s.daily).length
    );
    expect(element.querySelector('.chip--daily')?.textContent).toContain(
      'uso no dia a dia'
    );
  });
});
