import {
  Component,
  computed,
  forwardRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IdGeneratorService } from '@shared/components/utils/id-generator.service';

export type InputType = 'text' | 'number' | 'email' | 'password';

// Emojis, modificadores de tom de pele e os caracteres invisíveis que os
// compõem (variation selector e ZWJ)
const EMOJI_REGEX =
  /[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Variation_Selector}\p{Join_Control}]/gu;

@Component({
  selector: 'app-input-custom',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputCustomComponent),
      multi: true,
    },
  ],
  templateUrl: './input-custom.component.html',
  styleUrl: './input-custom.component.scss',
  host: {
    class: 'fieldset',
  },
})
export class InputCustomComponent implements ControlValueAccessor {
  readonly #idGenerator = inject(IdGeneratorService);

  readonly label = input<string>('');
  readonly type = input.required<InputType>();
  readonly title = input.required<string>();
  readonly placeholder = input.required<string>();
  readonly errorMessages = input<string[] | null>(null);
  readonly isDisable = input<boolean>(false);
  readonly isTextarea = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly required = input<boolean>(true);

  readonly inputId = computed(() => this.#idGenerator.gerarId(this.label()));
  readonly hasErrors = computed(() => !!this.errorMessages()?.length);
  readonly errorIds = computed(() =>
    (this.errorMessages() ?? [])
      .map((_, index) => `${this.inputId()}-error-${index}`)
      .join(' ')
  );

  /** Estado de desabilitado vindo do FormControl (via setDisabledState). */
  private readonly disabledByForm = signal(false);
  readonly disabled = computed(() => this.isDisable() || this.disabledByForm());

  value = '';

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    const sanitized = target.value.replaceAll(EMOJI_REGEX, '');
    if (sanitized !== target.value) target.value = sanitized;

    this.value = sanitized;
    this.onChange(this.value);
    this.onTouched();
  }

  onInputBlur(): void {
    this.onTouched();
  }

  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabledByForm.set(isDisabled);
  }
}
