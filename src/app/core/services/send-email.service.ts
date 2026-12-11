import { Injectable } from '@angular/core';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { environment } from 'src/environments/environment';
import { EmailParams } from '@shared/interfaces/contact.interface';

@Injectable({
  providedIn: 'root',
})
export class SendEmailService {
  private readonly serviceID = environment.emailServiceID;
  private readonly templateID = environment.emailTemplateID;
  private readonly publicKey = environment.emailPublicKey;

  sendEmail(form: EmailParams): Promise<EmailJSResponseStatus> {
    const templateParams = {
      title: form.title,
      recipient: form.recipient,
      user: form.user,
      data: form.data,
      message: form.message,
      email: form.email,
    };

    // A chave pública é passada por envio, evitando inicializar o SDK
    // durante o SSR (onde ele nunca é usado).
    return emailjs.send(this.serviceID, this.templateID, templateParams, {
      publicKey: this.publicKey,
    });
  }
}
