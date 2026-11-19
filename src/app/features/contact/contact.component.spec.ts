import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmailJSResponseStatus } from '@emailjs/browser';
import Swal, { SweetAlertResult } from 'sweetalert2';
import { SendEmailService } from '@core/services/send-email.service';

import { ContactComponent } from 'src/app/features/contact/contact.component';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let sendEmail: jasmine.Spy;
  let swalFire: jasmine.Spy;

  const fillValidForm = () =>
    component.contactForm.setValue({
      fullname: 'Andre Alves',
      email: 'andre@example.com',
      message: 'Olá, gostaria de conversar sobre uma vaga.',
    });

  beforeEach(async () => {
    sendEmail = jasmine
      .createSpy('sendEmail')
      .and.resolveTo({ status: 200, text: 'OK' } as EmailJSResponseStatus);

    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [{ provide: SendEmailService, useValue: { sendEmail } }],
    }).compileComponents();

    swalFire = spyOn(Swal, 'fire').and.resolveTo(
      {} as SweetAlertResult<unknown>
    );

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not send when the form is invalid and should show errors', () => {
    component.onSubmit();
    fixture.detectChanges();

    expect(sendEmail).not.toHaveBeenCalled();
    expect(component.contactForm.touched).toBeTrue();
    expect(component.getErrorMessages('fullname').length).toBeGreaterThan(0);
  });

  it('should send the email and reset the form on success', async () => {
    fillValidForm();

    component.onSubmit();
    expect(component.isLoading()).toBeTrue();
    await fixture.whenStable();

    expect(sendEmail).toHaveBeenCalledOnceWith(
      jasmine.objectContaining({
        user: 'Andre Alves',
        email: 'andre@example.com',
        message: 'Olá, gostaria de conversar sobre uma vaga.',
      })
    );
    expect(swalFire).toHaveBeenCalledWith(
      jasmine.objectContaining({ icon: 'success' })
    );
    expect(component.contactForm.getRawValue().fullname).toBe('');
    expect(component.isLoading()).toBeFalse();
  });

  it('should show an error and keep the data when sending fails', async () => {
    sendEmail.and.rejectWith(new Error('network'));
    fillValidForm();

    component.onSubmit();
    await fixture.whenStable();

    expect(swalFire).toHaveBeenCalledWith(
      jasmine.objectContaining({ icon: 'error' })
    );
    expect(component.contactForm.getRawValue().fullname).toBe('Andre Alves');
    expect(component.isLoading()).toBeFalse();
  });
});
