import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PhoneFormatDirective } from './phone-format.directive';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, PhoneFormatDirective],
  template: `<input appPhoneFormat [formControl]="phone" />`,
})
class HostComponent {
  phone = new FormControl('');
}

describe('PhoneFormatDirective', () => {
  let fixture: ComponentFixture<HostComponent>;
  let input: HTMLInputElement;

  const type = (value: string) => {
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  it('should format partial numbers', () => {
    type('85');
    expect(input.value).toBe('(85');

    type('8599');
    expect(input.value).toBe('(85) 99');
  });

  it('should format a full mobile number and update the control', () => {
    type('85992794032');
    expect(input.value).toBe('(85) 99279-4032');
    expect(fixture.componentInstance.phone.value).toBe('(85) 99279-4032');
  });

  it('should drop non-digits and limit to 11 digits', () => {
    type('abc85-99279-40321234');
    expect(input.value).toBe('(85) 99279-4032');
  });
});
