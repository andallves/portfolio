import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { CONTACT } from '@core/data/contact';
import { ClipboardService } from '@core/services/clipboard.service';
import { IconComponent } from '@shared/components/icon/icon.component';

export const COPY_FEEDBACK_MS = 2000;

@Component({
  selector: 'app-contact-channels',
  imports: [IconComponent],
  templateUrl: './contact-channels.component.html',
  styleUrl: './contact-channels.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactChannelsComponent {
  private readonly clipboard = inject(ClipboardService);
  private timer?: ReturnType<typeof setTimeout>;

  protected readonly contact = CONTACT;
  readonly copied = signal(false);

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  async copyEmail(): Promise<void> {
    if (!(await this.clipboard.copy(CONTACT.email))) return;

    this.copied.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.copied.set(false), COPY_FEEDBACK_MS);
  }
}
