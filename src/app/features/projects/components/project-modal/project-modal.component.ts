import { Component, inject } from '@angular/core';
import { NgClass, NgOptimizedImage } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { LucideAngularModule, X } from 'lucide-angular';
import { CardProject } from '@core/models/entities/card-project';
import { ButtonDefaultComponent } from '@shared/components/button-default/button-default.component';
import { CustomTextComponent } from '@shared/components/custom-text/custom-text.component';
import { DividerComponent } from '@shared/components/divider/divider.component';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [
    NgOptimizedImage,
    MatDialogModule,
    LucideAngularModule,
    ButtonDefaultComponent,
    CustomTextComponent,
    DividerComponent,
    NgClass,
  ],
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.scss',
})
export class ProjectModalComponent {
  readonly data = inject<CardProject>(MAT_DIALOG_DATA);
  protected readonly closeIcon = X;
}
