import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ROTATING_TECHNOLOGIES } from '@core/data/architecture-layers';
import { CONTACT, SOCIAL_LINKS } from '@core/data/contact';
import { IconComponent } from '@shared/components/icon/icon.component';
import { ArchitectureStackComponent } from './architecture-stack/architecture-stack.component';

/** Tempo que cada tecnologia fica visível no "Construindo com". */
const ROTATION_STEP_SECONDS = 2.5;

@Component({
  selector: 'app-hero',
  imports: [IconComponent, ArchitectureStackComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  protected readonly technologies = ROTATING_TECHNOLOGIES;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly cvUrl = CONTACT.cv;
  protected readonly rotationStep = ROTATION_STEP_SECONDS;
}
