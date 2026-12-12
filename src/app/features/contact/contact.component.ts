import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '@core/directives/reveal.directive';
import { ContactChannelsComponent } from './contact-channels/contact-channels.component';
import { ContactFormComponent } from './contact-form/contact-form.component';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective, ContactChannelsComponent, ContactFormComponent],
  template: `
    <section class="section contact">
      <div class="container contact__grid">
        <div>
          <h2 class="title-xl contact__title reveal" appReveal>
            Tem uma ideia ou uma vaga aberta? Vamos conversar.
          </h2>
          <p class="contact__lead">
            Estou disponível para projetos freelance, colaborações e boas
            conversas sobre tecnologia. Escolha o canal que preferir.
          </p>
          <app-contact-channels />
        </div>
        <app-contact-form class="reveal" appReveal />
      </div>
    </section>
  `,
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {}
