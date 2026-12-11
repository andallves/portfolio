import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([]), provideNoopAnimations()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'Andre Alves - Portfólio' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Andre Alves - Portfólio');
  });

  it('should render all main sections', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    for (const id of [
      'home',
      'about',
      'projects',
      'skills',
      'career',
      'contact',
    ]) {
      expect(compiled.querySelector(`#${id}`))
        .withContext(`section #${id}`)
        .not.toBeNull();
    }
    expect(compiled.querySelector('app-menu')).not.toBeNull();
    expect(compiled.querySelector('app-footer')).not.toBeNull();
  });
});
