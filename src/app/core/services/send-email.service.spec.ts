import { TestBed } from '@angular/core/testing';
import emailjs from '@emailjs/browser';
import { environment } from '@environments/environment';
import { EmailParams } from '@core/models/contact';
import { SendEmailService } from './send-email.service';

describe('SendEmailService', () => {
  const params: EmailParams = {
    title: 'Nova Mensagem!',
    recipient: 'Dev',
    user: 'Maria',
    data: '01/01/2026',
    message: 'Olá, tudo bem?',
    email: 'maria@empresa.com',
  };

  it('envia os parâmetros pelo EmailJS com as credenciais do ambiente', async () => {
    const send = spyOn(emailjs, 'send').and.resolveTo({
      status: 200,
      text: 'OK',
    });
    const service = TestBed.inject(SendEmailService);

    await service.send(params);

    expect(send).toHaveBeenCalledOnceWith(
      environment.emailServiceID,
      environment.emailTemplateID,
      { ...params },
      environment.emailPublicKey
    );
  });

  it('propaga a falha do envio', async () => {
    spyOn(emailjs, 'send').and.rejectWith(new Error('offline'));
    const service = TestBed.inject(SendEmailService);

    await expectAsync(service.send(params)).toBeRejected();
  });
});
