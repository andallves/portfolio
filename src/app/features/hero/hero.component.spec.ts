import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ROTATING_TECHNOLOGIES } from '@core/data/architecture-layers';
import { CONTACT, SOCIAL_LINKS } from '@core/data/contact';
import { HeroComponent } from './hero.component';

describe('HeroComponent', () => {
  let fixture: ComponentFixture<HeroComponent>;
  const query = (selector: string) =>
    fixture.nativeElement.querySelector(selector) as HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HeroComponent);
    fixture.detectChanges();
  });

  it('apresenta nome e chamada principal', () => {
    expect(query('h1').textContent).toContain('Andre');
    expect(query('h1').textContent).toContain('Alves');
    expect(query('.hero__badge').textContent).toContain('Aberto a projetos');
  });

  it('alterna as tecnologias em "Construindo com", em sequência', () => {
    const words = [
      ...fixture.nativeElement.querySelectorAll('.hero__rotator span'),
    ] as HTMLElement[];

    expect(words.map(w => w.textContent?.trim())).toEqual(
      ROTATING_TECHNOLOGIES
    );
    expect(words.map(w => w.style.animationDelay)).toEqual([
      '0s',
      '2.5s',
      '5s',
      '7.5s',
    ]);
  });

  it('leva aos projetos e baixa o currículo', () => {
    const [projects, cv] = [
      ...fixture.nativeElement.querySelectorAll('.hero__actions a'),
    ] as HTMLAnchorElement[];

    expect(projects.getAttribute('href')).toBe('#projects');
    expect(cv.getAttribute('href')).toBe(CONTACT.cv);
    expect(cv.hasAttribute('download')).toBeTrue();
  });

  it('linka as redes sociais com rótulo acessível', () => {
    const links = [
      ...fixture.nativeElement.querySelectorAll('.hero__social a'),
    ] as HTMLAnchorElement[];

    expect(links.map(l => l.getAttribute('aria-label'))).toEqual(
      SOCIAL_LINKS.map(s => s.label)
    );
    expect(links.every(l => l.rel === 'noopener')).toBeTrue();
  });

  it('inclui a pilha de arquitetura', () => {
    expect(query('app-architecture-stack')).not.toBeNull();
  });
});
