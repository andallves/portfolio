import { AbstractControl } from '@angular/forms';

type MessageBuilder = (
  label: string,
  error: { requiredLength?: number }
) => string;

const MESSAGES: Record<string, MessageBuilder> = {
  required: label => `Preencha o campo <strong>${label}</strong>.`,
  minlength: (label, error) =>
    `<strong>${label}</strong> precisa de pelo menos ${error.requiredLength} caracteres.`,
  maxlength: (label, error) =>
    `<strong>${label}</strong> aceita no máximo ${error.requiredLength} caracteres.`,
  email: () => 'Informe um e-mail válido.',
};

const fallback: MessageBuilder = label =>
  `Verifique o campo <strong>${label}</strong>.`;

/** Mensagens de validação de um campo, exibidas só depois que ele foi tocado. */
export function getErrorMessages(
  control: AbstractControl | null,
  label: string
): string[] {
  if (!control?.errors || !control.touched) return [];

  return Object.entries(control.errors).map(([key, error]) =>
    (MESSAGES[key] ?? fallback)(label, error)
  );
}
