import { TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  it('reúne o convite, os canais e o formulário', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h2')?.textContent).toContain(
      'Vamos conversar'
    );
    expect(element.querySelector('app-contact-channels')).not.toBeNull();
    expect(element.querySelector('app-contact-form')).not.toBeNull();
  });
});
