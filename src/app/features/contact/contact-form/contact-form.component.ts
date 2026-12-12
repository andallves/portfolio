import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ContactValue, EmailParams } from '@core/models/contact';
import { SendStatus } from '@core/models/send-status';
import { SendEmailService } from '@core/services/send-email.service';
import { IconComponent } from '@shared/components/icon/icon.component';
import { getErrorMessages } from '@shared/validators/error-messages';
import { SendFeedbackComponent } from '../send-feedback/send-feedback.component';

interface FieldConfig {
  name: keyof ContactValue;
  label: string;
  placeholder: string;
  type?: string;
  autocomplete?: string;
  multiline?: boolean;
}

const FIELDS: FieldConfig[] = [
  {
    name: 'fullname',
    label: 'Nome',
    placeholder: 'Como posso te chamar?',
    type: 'text',
    autocomplete: 'name',
  },
  {
    name: 'email',
    label: 'E-mail',
    placeholder: 'voce@empresa.com',
    type: 'email',
    autocomplete: 'email',
  },
  {
    name: 'message',
    label: 'Mensagem',
    placeholder: 'Conte um pouco sobre o projeto ou a vaga',
    multiline: true,
  },
];

export const toEmailParams = (value: ContactValue): EmailParams => ({
  title: 'Nova Mensagem!',
  recipient: 'Dev - Andre Alves',
  user: value.fullname,
  email: value.email,
  message: value.message,
  data: new Date().toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }),
});

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, IconComponent, SendFeedbackComponent],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFormComponent {
  private readonly emailService = inject(SendEmailService);

  protected readonly fields = FIELDS;
  readonly status = signal<SendStatus>('idle');

  readonly form = inject(NonNullableFormBuilder).group({
    fullname: ['', [Validators.required, Validators.minLength(4)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  get sending(): boolean {
    return this.status() === 'sending';
  }

  errors(field: FieldConfig): string[] {
    return getErrorMessages(this.form.controls[field.name], field.label);
  }

  async submit(): Promise<void> {
    if (this.sending) return;

    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.status.set('sending');
    try {
      await this.emailService.send(toEmailParams(this.form.getRawValue()));
      this.form.reset();
      this.status.set('sent');
    } catch (error) {
      // O EmailJS devolve o motivo em `status` e `text` (ex.: 412, conta desconectada).
      console.error('Falha ao enviar o e-mail de contato:', error);
      this.status.set('error');
    }
  }

  closeFeedback(): void {
    this.status.set('idle');
  }
}
