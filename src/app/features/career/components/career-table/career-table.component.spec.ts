import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { experiencesData } from '@core/data/experiences';

import { CareerTableComponent } from './career-table.component';

describe('CareerTableComponent', () => {
  let component: CareerTableComponent;
  let fixture: ComponentFixture<CareerTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CareerTableComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(CareerTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('experiences', experiencesData);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the first experience immediately', () => {
    expect(component.activeExperience).toEqual(experiencesData[0]);
    const title: HTMLElement = fixture.nativeElement.querySelector(
      '.content__header--title'
    );
    expect(title.textContent?.trim()).toBe(experiencesData[0].title);
  });

  it('should switch the content when another experience is selected', fakeAsync(() => {
    const second = experiencesData[1];
    if (!second) return pending('Necessário ao menos 2 experiências');

    component.setActiveExperience(second.id);
    fixture.detectChanges();
    tick(300);
    fixture.detectChanges();

    expect(component.activeExperienceId).toBe(second.id);
    expect(component.activeExperience).toEqual(second);
  }));
});
