import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CONTACT } from '@core/data/contact';
import { ClipboardService } from '@core/services/clipboard.service';
import {
  COPY_FEEDBACK_MS,
  ContactChannelsComponent,
} from './contact-channels.component';

describe('ContactChannelsComponent', () => {
  let fixture: ComponentFixture<ContactChannelsComponent>;
  let component: ContactChannelsComponent;
  let clipboard: jasmine.SpyObj<ClipboardService>;

  const copyButton = () =>
    fixture.nativeElement.querySelector('.copy') as HTMLButtonElement;

  beforeEach(() => {
    jasmine.clock().install();
    clipboard = jasmine.createSpyObj<ClipboardService>(['copy']);
    clipboard.copy.and.resolveTo(true);
    TestBed.configureTestingModule({
      providers: [{ provide: ClipboardService, useValue: clipboard }],
    });
    fixture = TestBed.createComponent(ContactChannelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => jasmine.clock().uninstall());

  it('lista e-mail, WhatsApp e LinkedIn com os links certos', () => {
    const hrefs = [
      ...fixture.nativeElement.querySelectorAll('.channel__link'),
    ].map((a: HTMLAnchorElement) => a.getAttribute('href'));

    expect(hrefs).toEqual([
      `mailto:${CONTACT.email}`,
      CONTACT.whatsapp,
      CONTACT.linkedin,
    ]);
  });

  it('copia o e-mail e mostra "Copiado" por alguns segundos', async () => {
    await component.copyEmail();
    fixture.detectChanges();

    expect(clipboard.copy).toHaveBeenCalledWith(CONTACT.email);
    expect(copyButton().textContent).toContain('Copiado');
    expect(copyButton().classList).toContain('copy--done');
    expect(fixture.nativeElement.textContent).toContain('E-mail copiado');

    jasmine.clock().tick(COPY_FEEDBACK_MS);
    fixture.detectChanges();

    expect(copyButton().textContent).toContain('Copiar');
  });

  it('copia ao clicar no botão', async () => {
    copyButton().click();
    await fixture.whenStable();

    expect(clipboard.copy).toHaveBeenCalledWith(CONTACT.email);
  });

  it('reinicia o tempo ao copiar de novo', async () => {
    await component.copyEmail();
    jasmine.clock().tick(COPY_FEEDBACK_MS - 500);
    await component.copyEmail();
    jasmine.clock().tick(COPY_FEEDBACK_MS - 500);
    expect(component.copied()).toBeTrue();

    jasmine.clock().tick(500);
    expect(component.copied()).toBeFalse();
  });

  it('não mostra confirmação quando a cópia falha', async () => {
    clipboard.copy.and.resolveTo(false);

    await component.copyEmail();
    fixture.detectChanges();

    expect(component.copied()).toBeFalse();
    expect(copyButton().textContent).toContain('Copiar');
  });

  it('cancela o temporizador ao ser destruído', async () => {
    await component.copyEmail();

    fixture.destroy();
    jasmine.clock().tick(COPY_FEEDBACK_MS);

    expect(component.copied()).toBeTrue();
  });
});
