import { ComponentFixture, TestBed } from '@angular/core/testing';
import { projects } from '@core/data/projects-info';

import { CarouselComponent } from 'src/app/features/projects/components/carousel/carousel.component';

describe('CarouselComponent', () => {
  let component: CarouselComponent;
  let fixture: ComponentFixture<CarouselComponent>;

  const activeIndex = () =>
    (component as unknown as { cardActive: number }).cardActive;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CarouselComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('cardProject', projects);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render one card per project', () => {
    const cards = fixture.nativeElement.querySelectorAll('app-project-card');
    expect(cards.length).toBe(projects.length);
  });

  it('should navigate forward and backward within bounds', () => {
    expect(activeIndex()).toBe(0);
    expect(component.hasPrev).toBeFalse();

    component.prevCard();
    expect(activeIndex()).toBe(0);

    component.nextCard();
    expect(activeIndex()).toBe(1);

    for (let i = 0; i < projects.length + 2; i++) component.nextCard();
    expect(activeIndex()).toBe(projects.length - 1);
    expect(component.hasNext).toBeFalse();
  });

  it('should reset to the first card when the list changes', () => {
    component.nextCard();
    component.nextCard();
    expect(activeIndex()).toBe(2);

    fixture.componentRef.setInput('cardProject', projects.slice(0, 1));
    fixture.detectChanges();

    expect(activeIndex()).toBe(0);
  });

  it('should disable the navigation buttons at the edges', () => {
    const prev: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.carousel-content__button.prev'
    );
    const next: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.carousel-content__button.next'
    );

    expect(prev.disabled).toBeTrue();
    expect(next.disabled).toBe(projects.length <= 1);
  });
});
