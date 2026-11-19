import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Icon } from '@core/models/entities/icon';
import { HeadingComponent } from '@shared/components/heading/heading.component';
import { carrerIcon } from '@core/data/icons';
import { CareerTableComponent } from 'src/app/features/career/components/career-table/career-table.component';
import { ExperienceService } from '@core/services/experience.service';

@Component({
  selector: 'app-career',
  standalone: true,
  imports: [HeadingComponent, CareerTableComponent],
  templateUrl: './career.component.html',
  styleUrl: './career.component.scss',
})
export class CareerComponent {
  protected readonly carrerIcon: Icon = carrerIcon;

  private readonly experienceService = inject(ExperienceService);

  protected readonly experiences = toSignal(
    this.experienceService.experiences,
    { initialValue: [] }
  );
}
