import { Injectable } from '@angular/core';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { environment } from '@environments/environment';
import { EmailParams } from '@core/models/contact';

@Injectable({ providedIn: 'root' })
export class SendEmailService {
  send(params: EmailParams): Promise<EmailJSResponseStatus> {
    return emailjs.send(
      environment.emailServiceID,
      environment.emailTemplateID,
      { ...params },
      environment.emailPublicKey
    );
  }
}
