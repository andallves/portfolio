import { Component } from '@angular/core';
import { Icon } from 'src/app/core/models/entities/icon';
import { HeadingComponent } from '@shared/components/heading/heading.component';
import { downloadIcon, headingIcon } from '@core/data/icons';
import { ScrollClassDirective } from '@core/directives/scroll-class.directive';
import { ButtonSecondaryComponent } from '@shared/components/button-secondary/button-secondary.component';
import { NgOptimizedImage } from '@angular/common';
import { BackgroundComponent } from '@core/layouts/background/background.component';

@Component({
  selector: 'app-about-me',
  standalone: true,
  imports: [
    HeadingComponent,
    ScrollClassDirective,
    ButtonSecondaryComponent,
    NgOptimizedImage,
    BackgroundComponent,
  ],
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.scss',
})
export class AboutMeComponent {
  headingIcon: Icon = headingIcon;
  protected readonly downloadIcon = downloadIcon;
}
