import { Component, inject, Input } from '@angular/core';
import { NgOptimizedImage, SlicePipe } from '@angular/common';
import { CardProject } from '@core/models/entities/card-project';
import { CustomTextComponent } from '@shared/components/custom-text/custom-text.component';
import { CarouselItemDirective } from '@core/directives/carousel-item.directive';
import { MatDialog } from '@angular/material/dialog';
import { ProjectModalComponent } from 'src/app/features/projects/components/project-modal/project-modal.component';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [
    SlicePipe,
    NgOptimizedImage,
    CustomTextComponent,
    CarouselItemDirective,
  ],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
})
export class ProjectCardComponent {
  @Input({ required: true }) cardProject!: CardProject;
  @Input() cardItem = 0;
  @Input() cardActive = 0;

  private readonly dialog = inject(MatDialog);

  openModalProject(exitAnimationDuration: string) {
    this.dialog.open(ProjectModalComponent, {
      data: this.cardProject,
      exitAnimationDuration,
      panelClass: ['animate__animated', 'animate__zoomIn'],
    });
  }
}
