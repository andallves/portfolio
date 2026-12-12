import { AbstractControl, ValidationErrors } from '@angular/forms';
import { getErrorMessages } from './error-messages';

describe('getErrorMessages', () => {
  const control = (errors: ValidationErrors | null, touched = true) =>
    ({ errors, touched }) as AbstractControl;

  it('não mostra nada sem controle, sem erros ou antes do toque', () => {
    expect(getErrorMessages(null, 'Nome')).toEqual([]);
    expect(getErrorMessages(control(null), 'Nome')).toEqual([]);
    expect(
      getErrorMessages(control({ required: true }, false), 'Nome')
    ).toEqual([]);
  });

  it('descreve cada validação com o rótulo do campo', () => {
    expect(getErrorMessages(control({ required: true }), 'Nome')).toEqual([
      'Preencha o campo <strong>Nome</strong>.',
    ]);
    expect(
      getErrorMessages(control({ minlength: { requiredLength: 4 } }), 'Nome')
    ).toEqual(['<strong>Nome</strong> precisa de pelo menos 4 caracteres.']);
    expect(
      getErrorMessages(control({ maxlength: { requiredLength: 9 } }), 'Nome')
    ).toEqual(['<strong>Nome</strong> aceita no máximo 9 caracteres.']);
    expect(getErrorMessages(control({ email: true }), 'E-mail')).toEqual([
      'Informe um e-mail válido.',
    ]);
  });

  it('usa uma mensagem genérica para validações desconhecidas', () => {
    expect(getErrorMessages(control({ pattern: true }), 'Telefone')).toEqual([
      'Verifique o campo <strong>Telefone</strong>.',
    ]);
  });

  it('lista todos os erros do campo', () => {
    const errors = { required: true, email: true };
    expect(getErrorMessages(control(errors), 'E-mail').length).toBe(2);
  });
});
