import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SendEmailService } from '@core/services/send-email.service';
import { ContactFormComponent, toEmailParams } from './contact-form.component';

describe('ContactFormComponent', () => {
  let fixture: ComponentFixture<ContactFormComponent>;
  let component: ContactFormComponent;
  let emailService: jasmine.SpyObj<SendEmailService>;

  const valid = {
    fullname: 'Maria Silva',
    email: 'maria@empresa.com',
    message: 'Olá! Tenho uma vaga para você.',
  };

  const element = () => fixture.nativeElement as HTMLElement;
  const errorText = (id: string) =>
    element().querySelector(`#contact-${id}-error`)?.textContent ?? '';
  const submitButton = () =>
    element().querySelector('.form__submit') as HTMLButtonElement;

  const type = (id: string, value: string) => {
    const input = element().querySelector(`#contact-${id}`) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
  };

  const fill = (value = valid) => {
    type('fullname', value.fullname);
    type('email', value.email);
    type('message', value.message);
    fixture.detectChanges();
  };

  const submit = async () => {
    element().querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();
  };

  beforeEach(() => {
    emailService = jasmine.createSpyObj<SendEmailService>(['send']);
    TestBed.configureTestingModule({
      providers: [{ provide: SendEmailService, useValue: emailService }],
    });
    fixture = TestBed.createComponent(ContactFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => (document.body.style.overflow = ''));

  it('monta os parâmetros do e-mail a partir do formulário', () => {
    expect(toEmailParams(valid, new Date(2026, 0, 2))).toEqual({
      title: 'Nova Mensagem!',
      recipient: 'Dev - Andre Alves',
      user: valid.fullname,
      email: valid.email,
      message: valid.message,
      data: '02/01/2026',
    });
    expect(toEmailParams(valid).data).toBe(
      new Date().toLocaleDateString('pt-BR')
    );
  });

  it('tem campos rotulados para nome, e-mail e mensagem', () => {
    const labels = [...element().querySelectorAll('label')].map(l =>
      l.textContent?.trim()
    );

    expect(labels).toEqual(['Nome', 'E-mail', 'Mensagem']);
    expect(element().querySelector('textarea#contact-message')).not.toBeNull();
    expect(
      element().querySelector('input#contact-email')?.getAttribute('type')
    ).toBe('email');
  });

  it('não envia e mostra os erros quando o formulário está vazio', async () => {
    await submit();

    expect(emailService.send).not.toHaveBeenCalled();
    expect(element().querySelectorAll('.field__error').length).toBe(3);
    expect(
      element().querySelector('#contact-fullname')?.getAttribute('aria-invalid')
    ).toBe('true');
  });

  it('valida formato do e-mail e tamanho mínimo', () => {
    fill({ fullname: 'Al', email: 'invalido', message: 'curta' });

    expect(errorText('fullname')).toContain('pelo menos 4');
    expect(errorText('email')).toContain('e-mail válido');
    expect(errorText('message')).toContain('pelo menos 10');
  });

  it('não mostra erros antes de o campo ser tocado', () => {
    expect(element().querySelector('.field__error')).toBeNull();
  });

  it('mostra "Enviando…" enquanto envia e bloqueia novo envio', async () => {
    let resolve!: () => void;
    emailService.send.and.returnValue(
      new Promise(r => (resolve = () => r({ status: 200, text: 'OK' })))
    );
    fill();

    const pending = component.submit();
    fixture.detectChanges();

    expect(submitButton().textContent).toContain('Enviando…');
    expect(submitButton().disabled).toBeTrue();
    expect(submitButton().getAttribute('aria-busy')).toBe('true');

    await component.submit();
    expect(emailService.send).toHaveBeenCalledTimes(1);

    resolve();
    await pending;
  });

  it('envia, limpa o formulário e mostra o sucesso', async () => {
    emailService.send.and.resolveTo({ status: 200, text: 'OK' });
    fill();

    await submit();

    expect(emailService.send).toHaveBeenCalledOnceWith(
      jasmine.objectContaining({
        user: valid.fullname,
        email: valid.email,
        message: valid.message,
      })
    );
    expect(component.status()).toBe('sent');
    expect(component.form.getRawValue()).toEqual({
      fullname: '',
      email: '',
      message: '',
    });
    expect(
      element().querySelector('app-send-feedback h2')?.textContent
    ).toContain('Mensagem enviada');
  });

  it('mantém o texto e mostra o erro quando o envio falha', async () => {
    const log = spyOn(console, 'error');
    emailService.send.and.rejectWith(new Error('offline'));
    fill();

    await submit();

    expect(log).toHaveBeenCalledWith(
      'Falha ao enviar o e-mail de contato:',
      jasmine.any(Error)
    );
    expect(component.status()).toBe('error');
    expect(component.form.getRawValue()).toEqual(valid);
    expect(
      element().querySelector('app-send-feedback h2')?.textContent
    ).toContain('Não foi possível');
  });

  it('tenta de novo pelo retorno de erro', async () => {
    spyOn(console, 'error');
    emailService.send.and.rejectWith(new Error('offline'));
    fill();
    await submit();

    emailService.send.and.resolveTo({ status: 200, text: 'OK' });
    (
      element().querySelector(
        'app-send-feedback .btn--primary'
      ) as HTMLButtonElement
    ).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(emailService.send).toHaveBeenCalledTimes(2);
    expect(component.status()).toBe('sent');
  });

  it('fecha o retorno e volta ao estado inicial', async () => {
    emailService.send.and.resolveTo({ status: 200, text: 'OK' });
    fill();
    await submit();

    (
      element().querySelector(
        'app-send-feedback .btn--primary'
      ) as HTMLButtonElement
    ).click();
    fixture.detectChanges();

    expect(component.status()).toBe('idle');
    expect(element().querySelector('app-send-feedback')).toBeNull();
    expect(submitButton().textContent).toContain('Enviar mensagem');
  });
});
