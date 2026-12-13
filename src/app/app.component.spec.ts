import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it(`should have the 'portfolio' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance.title).toEqual('portfolio');
  });

  it('links to WhatsApp with a valid wa.me URL', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a.whatsapp-link') as HTMLAnchorElement;

    expect(link).withContext('expected an anchor with class "whatsapp-link"').not.toBeNull();
    expect(link.getAttribute('href')).toBe('https://wa.me/2347089306018');
  });

  it('has nav links to Work, About and Wealth', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const nav = (fixture.nativeElement as HTMLElement).querySelector('nav[aria-label="Main"]');
    const labels = Array.from(nav?.querySelectorAll('a') ?? []).map((a) => a.textContent?.trim());

    expect(labels).toEqual(['Work', 'About', 'Wealth']);
  });

  it('toggles the mobile menu open and closed', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;

    expect(app.showMenu()).toBeFalse();
    app.toggleMenu();
    expect(app.showMenu()).toBeTrue();
    app.closeMenu();
    expect(app.showMenu()).toBeFalse();
  });
});
