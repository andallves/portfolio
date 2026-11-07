import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnologyIconComponent } from 'src/app/features/skills/components/technology-icon/technology-icon.component';
import { mainTechnologies } from '@core/data/skills';

describe('TechnologyIconComponent', () => {
  let component: TechnologyIconComponent;
  let fixture: ComponentFixture<TechnologyIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnologyIconComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TechnologyIconComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('technology', mainTechnologies[0]);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
