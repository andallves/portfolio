import { Component, inject, signal } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import Swal from 'sweetalert2';
import { HeadingComponent } from '@shared/components/heading/heading.component';
import { Icon } from '@core/models/entities/icon';
import { contactIcon, emailIcon, whatsappIcon } from '@core/data/icons';
import { BackToTopComponent } from '@shared/components/back-to-top/back-to-top.component';
import { FormComponent } from '@shared/components/form/form.component';
import { SocialMediaComponent } from '@shared/components/social-media/social-media.component';
import { ButtonSecondaryComponent } from '@shared/components/button-secondary/button-secondary.component';
import { ScrollClassDirective } from '@core/directives/scroll-class.directive';
import { InputCustomComponent } from '@shared/components/input-custom/input-custom.component';
import { ErrorMessageHelper } from '@shared/validators/error-message-helper/error-message.helper';
import { EmailParams } from '@shared/interfaces/contact.interface';
import { SendEmailService } from '@core/services/send-email.service';
import { ButtonSubmitComponent } from '@shared/components/form/components/button-submit/button-submit.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    HeadingComponent,
    BackToTopComponent,
    FormComponent,
    SocialMediaComponent,
    ButtonSecondaryComponent,
    ScrollClassDirective,
    InputCustomComponent,
    ReactiveFormsModule,
    ButtonSubmitComponent,
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  protected readonly contactIcon: Icon = contactIcon;
  protected readonly whatsappIcon: Icon = whatsappIcon;
  protected readonly emailIcon: Icon = emailIcon;

  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly sendEmailService = inject(SendEmailService);

  readonly isLoading = signal(false);

  readonly contactForm = this.formBuilder.group({
    fullname: ['', [Validators.required, Validators.minLength(4)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  getErrorMessages(controlName: string): string[] {
    const control = this.contactForm.get(controlName);
    return ErrorMessageHelper.getErrorMessages(control, controlName);
  }

  onSubmit(): void {
    this.contactForm.markAllAsTouched();
    if (this.contactForm.invalid || this.isLoading()) return;

    const { fullname, email, message } = this.contactForm.getRawValue();

    void this.sendEmail({
      title: 'Nova Mensagem!',
      recipient: 'Dev - Andre Alves',
      user: fullname,
      data: new Date().toLocaleDateString('pt-BR'),
      message,
      email,
    });
  }

  private async sendEmail(emailInfo: EmailParams): Promise<void> {
    this.isLoading.set(true);
    try {
      await this.sendEmailService.sendEmail(emailInfo);
      this.contactForm.reset();

      await Swal.fire({
        title: 'Mensagem enviada!',
        icon: 'success',
      });
    } catch {
      await Swal.fire({
        title: 'Erro ao enviar mensagem',
        text: 'Não foi possível enviar. Tente me chamar no LinkedIn!',
        icon: 'error',
      });
    } finally {
      this.isLoading.set(false);
    }
  }
}
