import { AbstractControl, ValidationErrors } from '@angular/forms';
import { ErrorMessageHelper } from './error-message.helper';

describe(ErrorMessageHelper.name, () => {
  function makeControl(
    errors: ValidationErrors | null,
    touched = true
  ): AbstractControl {
    return { errors, touched } as unknown as AbstractControl;
  }

  it('should return empty array when control is null', () => {
    const res = ErrorMessageHelper.getErrorMessages(null, 'fullname');
    expect(res).toEqual([]);
  });

  it('should return empty array when control has no errors', () => {
    const control = makeControl(null, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'fullname');
    expect(res).toEqual([]);
  });

  it('should return empty array when control is not touched', () => {
    const control = makeControl({ required: true }, false);
    const res = ErrorMessageHelper.getErrorMessages(control, 'fullname');
    expect(res).toEqual([]);
  });

  it('should return required message using default label', () => {
    const control = makeControl({ required: true }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'fullname');
    expect(res).toEqual(["O <strong>'Nome'</strong> é obrigatório."]);
  });

  it('should return minlength message with requiredLength', () => {
    const control = makeControl({ minlength: { requiredLength: 3 } }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'fullname');
    expect(res).toEqual([
      "O <strong>'Nome'</strong> deve ter no mínimo 3 caracteres.",
    ]);
  });

  it('should return maxlength message with requiredLength using feminine article', () => {
    const control = makeControl({ maxlength: { requiredLength: 10 } }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'message');
    expect(res).toEqual([
      "A <strong>'Mensagem'</strong> deve ter no máximo 10 caracteres.",
    ]);
  });

  it('should return email message', () => {
    const control = makeControl({ email: true }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'email');
    expect(res).toEqual(["Informe um <strong>'Email'</strong> válido."]);
  });

  it('should return pattern message', () => {
    const control = makeControl({ pattern: true }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'phone');
    expect(res).toEqual([
      "O <strong>'phone'</strong> está num formato inválido.",
    ]);
  });

  it('should return generic message for unknown error keys', () => {
    const control = makeControl({ customError: true }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'username');
    expect(res).toEqual(["O <strong>'username'</strong> inválido."]);
  });

  it('should use custom labels when provided', () => {
    const control = makeControl({ required: true }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'name', {
      name: 'Nome Completo',
    });
    expect(res.length).toBe(1);
    expect(res[0]).toContain("'Nome Completo'");
  });

  it('should use custom genders when provided', () => {
    const control = makeControl({ email: true }, true);
    const res = ErrorMessageHelper.getErrorMessages(
      control,
      'email',
      undefined,
      { email: 'f' }
    );
    expect(res).toEqual(["Informe uma <strong>'Email'</strong> válido."]);
  });

  it('should infer feminine gender from label ending in "a"', () => {
    const control = makeControl({ required: true }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'password', {
      password: 'Senha',
    });
    expect(res).toEqual(["A <strong>'Senha'</strong> é obrigatório."]);
  });

  it('should return multiple messages when multiple errors exist', () => {
    const control = makeControl(
      { required: true, minlength: { requiredLength: 2 }, pattern: true },
      true
    );
    const res = ErrorMessageHelper.getErrorMessages(control, 'email');
    expect(res.some(m => m.includes('é obrigatório'))).toBe(true);
    expect(res.some(m => m.includes('deve ter no mínimo 2 caracteres'))).toBe(
      true
    );
    expect(res.some(m => m.includes('está num formato inválido'))).toBe(true);
    expect(res.length).toBe(3);
  });

  it('should handle minlength error when requiredLength is missing', () => {
    const control = makeControl({ minlength: {} }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'fullname');
    expect(res).toEqual([
      "O <strong>'Nome'</strong> deve ter no mínimo N caracteres.",
    ]);
  });

  it('should handle maxlength error when requiredLength is missing', () => {
    const control = makeControl({ maxlength: {} }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'fullname');
    expect(res).toEqual([
      "O <strong>'Nome'</strong> deve ter no máximo N caracteres.",
    ]);
  });

  it('should use fieldKey when no default label exists', () => {
    const control = makeControl({ customError: true }, true);
    const res = ErrorMessageHelper.getErrorMessages(control, 'someField');
    expect(res.length).toBe(1);
    expect(res[0]).toContain("'someField'");
  });
});
