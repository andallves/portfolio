import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { ActiveSectionService } from '@core/services/active-section.service';
import { AboutComponent } from '@features/about/about.component';
import { CareerComponent } from '@features/career/career.component';
import { ContactComponent } from '@features/contact/contact.component';
import { HeroComponent } from '@features/hero/hero.component';
import { ProjectsComponent } from '@features/projects/projects.component';
import { SkillsComponent } from '@features/skills/skills.component';
import { TechMarqueeComponent } from '@features/tech-marquee/tech-marquee.component';
import { BackToTopComponent } from '@layout/back-to-top/back-to-top.component';
import { FooterComponent } from '@layout/footer/footer.component';
import { HeaderComponent } from '@layout/header/header.component';

export const SECTION_IDS = [
  'home',
  'about',
  'projects',
  'skills',
  'career',
  'contact',
];

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    HeroComponent,
    TechMarqueeComponent,
    AboutComponent,
    ProjectsComponent,
    SkillsComponent,
    CareerComponent,
    ContactComponent,
    FooterComponent,
    BackToTopComponent,
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements AfterViewInit {
  private readonly activeSection = inject(ActiveSectionService);

  ngAfterViewInit(): void {
    this.activeSection.track(SECTION_IDS);
  }
}
