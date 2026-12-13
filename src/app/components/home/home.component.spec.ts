import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';
import { EmailJsGlobal } from '../contact/contact.component';

describe('HomeComponent', () => {
  beforeEach(async () => {
    const emailjsMock: EmailJsGlobal = {
      init: jasmine.createSpy('init'),
      send: jasmine.createSpy('send').and.returnValue(Promise.resolve({ status: 200, text: 'OK' })),
    };
    window.emailjs = emailjsMock;

    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    delete window.emailjs;
  });

  it('creates', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("renders the person's name in the page's single h1", () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const h1s = (fixture.nativeElement as HTMLElement).querySelectorAll('h1');

    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent).toContain('Adesina');
    expect(h1s[0].textContent).toContain('Engineering');
  });

  it('shows the selected work, a Wealth teaser and the contact form', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('#work')).toBeTruthy();
    expect(compiled.querySelector('a[href="/wealth"]')).toBeTruthy();
    expect(compiled.querySelector('#contact-me form')).toBeTruthy();
  });
});
