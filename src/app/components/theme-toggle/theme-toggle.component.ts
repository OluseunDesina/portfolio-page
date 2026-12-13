import { Component, effect, signal } from '@angular/core';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'theme';

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function systemPrefersLight(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: light)').matches;
}

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  template: `
    <button
      type="button"
      (click)="toggle()"
      [attr.aria-pressed]="theme() === 'dark'"
      aria-label="Toggle dark mode"
      class="theme-toggle-btn rounded-full p-2 bg-white/10 hover:bg-white/20 transition-colors duration-200"
    >
      @if (theme() === 'dark') {
        <span aria-hidden="true">🌙</span>
      } @else {
        <span aria-hidden="true">☀️</span>
      }
    </button>
  `,
})
export class ThemeToggleComponent {
  /** Dark by default; an explicit stored choice always wins, otherwise a
   *  light system preference is honoured on first visit. */
  theme = signal<Theme>(readStoredTheme() ?? (systemPrefersLight() ? 'light' : 'dark'));

  constructor() {
    effect(() => {
      const isDark = this.theme() === 'dark';
      document.documentElement.classList.toggle('dark', isDark);
      try {
        localStorage.setItem(STORAGE_KEY, this.theme());
      } catch {
        // Storage unavailable (private browsing, disabled cookies, etc.) —
        // the theme still applies for the current session.
      }
    });
  }

  toggle(): void {
    this.theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }
}
