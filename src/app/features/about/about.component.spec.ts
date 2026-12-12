import { TestBed } from '@angular/core/testing';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  it('apresenta foto, texto e os fatos principais', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('img')?.getAttribute('alt')).toBe(
      'Andre Alves em um jardim'
    );
    expect(element.querySelector('h2')?.textContent).toContain(
      'Curioso por natureza'
    );
    expect(element.querySelectorAll('.about__fact').length).toBe(4);
    expect(element.textContent).toContain('Fortaleza, CE');
  });
});
