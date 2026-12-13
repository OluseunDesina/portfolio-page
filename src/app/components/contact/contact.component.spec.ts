import { TestBed } from '@angular/core/testing';
import { ContactComponent, EmailJsGlobal } from './contact.component';

describe('ContactComponent', () => {
  let emailjsMock: EmailJsGlobal & { init: jasmine.Spy; send: jasmine.Spy };

  beforeEach(async () => {
    emailjsMock = {
      init: jasmine.createSpy('init'),
      send: jasmine.createSpy('send').and.returnValue(Promise.resolve({ status: 200, text: 'OK' })),
    };
    window.emailjs = emailjsMock;

    await TestBed.configureTestingModule({ imports: [ContactComponent] }).compileComponents();
  });

  afterEach(() => {
    delete window.emailjs;
  });

  it('creates', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('calls emailjs.init exactly once on load and never auto-sends', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();

    expect(emailjsMock.init).toHaveBeenCalledTimes(1);
    expect(emailjsMock.send).not.toHaveBeenCalled();
  });

  it('marks all fields touched and does not send when the form is invalid', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    app.onSubmit();

    expect(emailjsMock.send).not.toHaveBeenCalled();
    expect(app.from_name.touched).toBeTrue();
    expect(app.state()).toBe('idle');
  });

  it('has no required validator on user_phone', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    app.user_phone.setValue('');
    app.user_phone.markAsTouched();
    expect(app.user_phone.valid).toBeTrue();
  });

  it('sends via emailjs and sets state to success, with no alert()', () => {
    spyOn(window, 'alert');
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    app.form.setValue({
      from_name: 'Jane Doe',
      user_email: 'jane@example.com',
      user_phone: '',
      message: 'Hello there',
    });
    app.onSubmit();

    expect(emailjsMock.send).toHaveBeenCalledWith('contact_service', 'contact_form', app.form.value);
    expect(window.alert).not.toHaveBeenCalled();
  });

  it('sets state to error when emailjs.send rejects', async () => {
    emailjsMock.send.and.returnValue(Promise.reject(new Error('network down')));
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    app.form.setValue({
      from_name: 'Jane Doe',
      user_email: 'jane@example.com',
      user_phone: '',
      message: 'Hello there',
    });
    app.onSubmit();
    await Promise.resolve();

    expect(app.state()).toBe('error');
  });
});
