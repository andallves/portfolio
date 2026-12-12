import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { MOBILE_NAV_ITEMS, NAV_ITEMS } from '@core/data/navigation';
import { ActiveSectionService } from '@core/services/active-section.service';
import { ScrollLockService } from '@core/services/scroll-lock.service';
import { ScrollProgressService } from '@core/services/scroll-progress.service';
import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-header',
  imports: [IconComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class HeaderComponent {
  private readonly scrollLock = inject(ScrollLockService);

  protected readonly navItems = NAV_ITEMS;
  protected readonly mobileItems = MOBILE_NAV_ITEMS;
  protected readonly active = inject(ActiveSectionService).active;
  protected readonly progress = inject(ScrollProgressService).progress;
  protected readonly menuOpen = signal(false);

  toggleMenu(): void {
    if (this.menuOpen()) {
      this.closeMenu();
      return;
    }
    this.menuOpen.set(true);
    this.scrollLock.lock();
  }

  closeMenu(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.scrollLock.unlock();
  }
}
