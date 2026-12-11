import { TestBed } from '@angular/core/testing';
import { ActiveSectionService } from '@core/services/active-section.service';
import { AppComponent, SECTION_IDS } from './app.component';

describe('AppComponent', () => {
  it('monta a página com todas as seções, na ordem do menu', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const ids = [...element.querySelectorAll('main > [id]')].map(el => el.id);

    expect(ids).toEqual(SECTION_IDS);
    expect(element.querySelector('app-header')).not.toBeNull();
    expect(element.querySelector('app-footer')).not.toBeNull();
    expect(element.querySelector('app-back-to-top')).not.toBeNull();
    expect(element.querySelector('.skip-link')?.getAttribute('href')).toBe(
      '#main'
    );
  });

  it('acompanha a seção ativa depois de renderizar', () => {
    const track = spyOn(TestBed.inject(ActiveSectionService), 'track');
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    expect(track).toHaveBeenCalledOnceWith(SECTION_IDS);
  });
});
