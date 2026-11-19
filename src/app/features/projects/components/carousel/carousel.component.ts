import { Component, Input } from '@angular/core';
import { ChevronLeft, ChevronRight, LucideAngularModule } from 'lucide-angular';
import { CardProject } from '@core/models/entities/card-project';
import { ProjectCardComponent } from 'src/app/features/projects/components/project-card/project-card.component';
import { ScrollClassDirective } from '@core/directives/scroll-class.directive';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [ProjectCardComponent, LucideAngularModule, ScrollClassDirective],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss',
})
export class CarouselComponent {
  protected readonly nextIcon = ChevronRight;
  protected readonly prevIcon = ChevronLeft;
  protected cardActive = 0;
  private projects: CardProject[] = [];

  // Sempre que a lista muda (ex.: filtro aplicado), volta para o primeiro card,
  // evitando que o índice ativo aponte para um card inexistente.
  @Input({ required: true })
  set cardProject(value: CardProject[] | null | undefined) {
    this.projects = value ?? [];
    this.cardActive = 0;
  }

  get cardProject(): CardProject[] {
    return this.projects;
  }

  get hasNext(): boolean {
    return this.cardActive < this.projects.length - 1;
  }

  get hasPrev(): boolean {
    return this.cardActive > 0;
  }

  nextCard(): void {
    if (this.hasNext) this.cardActive += 1;
  }

  prevCard(): void {
    if (this.hasPrev) this.cardActive -= 1;
  }
}
