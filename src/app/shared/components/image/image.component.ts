import { Component, Input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Image } from '@core/models/entities/image';
import { ScrollClassDirective } from '@core/directives/scroll-class.directive';

@Component({
  selector: 'app-image',
  standalone: true,
  imports: [NgOptimizedImage, ScrollClassDirective],
  templateUrl: './image.component.html',
  styleUrl: './image.component.scss',
})
export class ImageComponent {
  @Input({ required: true }) image!: Image;
}
