import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputCustomComponent } from './input-custom.component';

describe('InputCustomComponent', () => {
  let component: InputCustomComponent;
  let fixture: ComponentFixture<InputCustomComponent>;

  const inputEl = (): HTMLInputElement =>
    fixture.nativeElement.querySelector('input');

  const typeText = (text: string) => {
    const input = inputEl();
    input.value = text;
    input.dispatchEvent(new Event('input'));
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputCustomComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputCustomComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('type', 'text');
    fixture.componentRef.setInput('title', 'Nome');
    fixture.componentRef.setInput('label', 'Nome');
    fixture.componentRef.setInput('placeholder', 'Digite seu nome');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should propagate typed value to the form control', () => {
    const onChange = jasmine.createSpy('onChange');
    component.registerOnChange(onChange);

    typeText('Andre');

    expect(onChange).toHaveBeenCalledWith('Andre');
    expect(component.value).toBe('Andre');
  });

  it('should strip emojis from the typed value', () => {
    const onChange = jasmine.createSpy('onChange');
    component.registerOnChange(onChange);

    typeText('Olá 👋🏽 mundo ❤️ ação');

    expect(onChange).toHaveBeenCalledWith('Olá  mundo  ação');
    expect(inputEl().value).toBe('Olá  mundo  ação');
  });

  it('should mark as touched on blur', () => {
    const onTouched = jasmine.createSpy('onTouched');
    component.registerOnTouched(onTouched);

    inputEl().dispatchEvent(new Event('blur'));

    expect(onTouched).toHaveBeenCalled();
  });

  it('should reflect disabled state from the form', () => {
    component.setDisabledState(true);
    fixture.detectChanges();
    expect(inputEl().disabled).toBeTrue();
  });

  it('should link error messages through aria attributes', () => {
    fixture.componentRef.setInput('errorMessages', ['Erro 1', 'Erro 2']);
    fixture.detectChanges();

    const input = inputEl();
    const errorIds = input.getAttribute('aria-describedby')?.split(' ') ?? [];

    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(errorIds.length).toBe(2);
    for (const id of errorIds) {
      expect(fixture.nativeElement.querySelector(`#${id}`)).not.toBeNull();
    }
  });
});
