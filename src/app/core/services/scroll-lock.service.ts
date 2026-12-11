import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

/** Trava a rolagem da página enquanto há sobreposições abertas (modal, menu). */
@Injectable({ providedIn: 'root' })
export class ScrollLockService {
  private readonly body = inject(DOCUMENT).body;
  private locks = 0;

  lock(): void {
    this.locks++;
    this.body.style.overflow = 'hidden';
  }

  unlock(): void {
    this.locks = Math.max(0, this.locks - 1);
    if (this.locks === 0) this.body.style.overflow = '';
  }
}
