import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { CareerTableComponent } from './career-table.component';
import { experiencesData } from '@core/data/experiences';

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
});
