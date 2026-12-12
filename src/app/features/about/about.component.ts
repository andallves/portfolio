import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '@core/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  protected readonly facts = [
    { label: 'Formação', value: 'Ciência da Computação no IFCE' },
    { label: 'Base', value: 'Fortaleza, CE' },
    { label: 'No dia a dia', value: 'Angular, React, C# e .NET' },
    { label: 'Como organizo', value: 'Clean Architecture, CQRS e SOLID' },
  ];
}
