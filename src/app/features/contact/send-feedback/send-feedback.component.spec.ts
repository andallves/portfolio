import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CONTACT } from '@core/data/contact';
import { ScrollLockService } from '@core/services/scroll-lock.service';
import {
  SendFeedbackComponent,
  createParticles,
} from './send-feedback.component';

describe('SendFeedbackComponent', () => {
  let fixture: ComponentFixture<SendFeedbackComponent>;
  let lock: jasmine.SpyObj<ScrollLockService>;

  const element = () => fixture.nativeElement as HTMLElement;
  const buttons = () =>
    [...element().querySelectorAll('button')] as HTMLButtonElement[];

  const render = (status: 'sent' | 'error') => {
    lock = jasmine.createSpyObj<ScrollLockService>(['lock', 'unlock']);
    TestBed.configureTestingModule({
      providers: [{ provide: ScrollLockService, useValue: lock }],
    });
    fixture = TestBed.createComponent(SendFeedbackComponent);
    fixture.componentRef.setInput('status', status);
    fixture.detectChanges();
  };

  it('distribui o confete em círculo e alterna cores e formatos', () => {
    const particles = createParticles(4);

    expect(particles.length).toBe(4);
    expect(particles[0]).toEqual({
      x: 62,
      y: 0,
      color: '#2cc6d4',
      radius: '50%',
    });
    expect(particles[1].radius).toBe('2px');
    expect(particles[2].x).toBeLessThan(0);
    expect(createParticles().length).toBe(10);
  });

  describe('sucesso', () => {
    beforeEach(() => render('sent'));

    it('confirma o envio com confete, como alerta acessível', () => {
      expect(element().querySelector('[role="alertdialog"]')).not.toBeNull();
      expect(element().querySelector('h2')?.textContent).toContain(
        'Mensagem enviada'
      );
      expect(element().querySelectorAll('.feedback__particle').length).toBe(10);
      expect(element().querySelector('.feedback--error')).toBeNull();
    });

    it('foca a ação principal e trava a rolagem até fechar', () => {
      expect(document.activeElement).toBe(buttons()[0]);
      expect(lock.lock).toHaveBeenCalledTimes(1);

      fixture.destroy();
      expect(lock.unlock).toHaveBeenCalledTimes(1);
    });

    it('volta ao portfólio pelo botão ou pelo Esc', () => {
      const closed = jasmine.createSpy();
      fixture.componentInstance.closed.subscribe(closed);

      buttons()[0].click();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

      expect(closed).toHaveBeenCalledTimes(2);
      expect(
        element().querySelector('.feedback__link')?.getAttribute('href')
      ).toBe(CONTACT.github);
    });
  });

  describe('erro', () => {
    beforeEach(() => render('error'));

    it('explica a falha, com outros canais e sem confete', () => {
      expect(element().querySelector('h2')?.textContent).toContain(
        'Não foi possível enviar'
      );
      expect(element().querySelector('.feedback--error')).not.toBeNull();
      expect(element().querySelectorAll('.feedback__particle').length).toBe(0);

      const channels = [
        ...element().querySelectorAll('.feedback__channels a'),
      ].map(a => a.getAttribute('href'));
      expect(channels).toEqual([`mailto:${CONTACT.email}`, CONTACT.whatsapp]);
    });

    it('permite tentar de novo ou fechar', () => {
      const retried = jasmine.createSpy();
      const closed = jasmine.createSpy();
      fixture.componentInstance.retried.subscribe(retried);
      fixture.componentInstance.closed.subscribe(closed);

      const [retry, close] = buttons();
      retry.click();
      close.click();

      expect(document.activeElement).toBe(retry);
      expect(retried).toHaveBeenCalledTimes(1);
      expect(closed).toHaveBeenCalledTimes(1);
    });
  });
});
