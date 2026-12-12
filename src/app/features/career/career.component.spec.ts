import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EXPERIENCES } from '@core/data/experiences';
import { CareerComponent } from './career.component';

describe('CareerComponent', () => {
  let fixture: ComponentFixture<CareerComponent>;

  const entries = () =>
    [...fixture.nativeElement.querySelectorAll('.entry')] as HTMLElement[];
  const moreButton = (entry: HTMLElement) =>
    entry.querySelector('.entry__more') as HTMLButtonElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(CareerComponent);
    fixture.detectChanges();
  });

  it('mostra a linha do tempo completa', () => {
    expect(entries().length).toBe(EXPERIENCES.length);
    expect(entries()[0].textContent).toContain(EXPERIENCES[0].place);
  });

  it('diferencia experiências destacadas e formação', () => {
    const last = entries().at(-1)!;

    expect(entries()[0].querySelector('.entry__dot--highlight')).not.toBeNull();
    expect(last.querySelector('.entry__dot--education')).not.toBeNull();
    expect(last.querySelector('.entry__place--education')).not.toBeNull();
  });

  it('expande e recolhe os detalhes com "Ler mais"', () => {
    const entry = entries()[0];
    expect(entry.querySelector('.entry__details')).toBeNull();
    expect(moreButton(entry).getAttribute('aria-expanded')).toBe('false');

    moreButton(entry).click();
    fixture.detectChanges();

    expect(entry.querySelector('.entry__details')?.textContent).toContain(
      EXPERIENCES[0].details!
    );
    expect(moreButton(entry).textContent?.trim()).toBe('Ler menos');
    expect(moreButton(entry).getAttribute('aria-expanded')).toBe('true');

    moreButton(entry).click();
    fixture.detectChanges();

    expect(entry.querySelector('.entry__details')).toBeNull();
    expect(moreButton(entry).textContent?.trim()).toBe('Ler mais');
  });

  it('não oferece "Ler mais" quando não há detalhes', () => {
    expect(moreButton(entries().at(-1)!)).toBeNull();
  });
});
