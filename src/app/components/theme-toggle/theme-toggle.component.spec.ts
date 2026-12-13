import { TestBed } from '@angular/core/testing';
import { ThemeToggleComponent } from './theme-toggle.component';

describe('ThemeToggleComponent', () => {
  beforeEach(() => {
    localStorage.removeItem('theme');
    document.documentElement.classList.remove('dark');
    spyOn(window, 'matchMedia').and.returnValue({ matches: false } as MediaQueryList);
  });

  afterEach(() => {
    localStorage.removeItem('theme');
    document.documentElement.classList.remove('dark');
  });

  it('defaults to dark when there is no stored choice and the system has no light preference', () => {
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.theme()).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBeTrue();
  });

  it('honours an explicit light system preference on first visit', () => {
    (window.matchMedia as jasmine.Spy).and.returnValue({ matches: true } as MediaQueryList);
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.theme()).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBeFalse();
  });

  it('toggles the theme and persists the choice across a fresh component instance', () => {
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    fixture.detectChanges();
    fixture.componentInstance.toggle();
    fixture.detectChanges();

    expect(fixture.componentInstance.theme()).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');

    const secondFixture = TestBed.createComponent(ThemeToggleComponent);
    secondFixture.detectChanges();
    expect(secondFixture.componentInstance.theme()).toBe('light');
  });

  it('wraps storage access in try/catch so a blocked localStorage does not crash the toggle', () => {
    spyOn(localStorage, 'setItem').and.throwError('storage blocked');
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    fixture.detectChanges();

    expect(() => fixture.componentInstance.toggle()).not.toThrow();
  });
});
