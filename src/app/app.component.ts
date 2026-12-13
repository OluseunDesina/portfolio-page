import { Component, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { FaviconBlinkService } from './favicon-blink.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FooterComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'portfolio';
  showMenu = signal(false);

  constructor() {
    const favicon = inject(FaviconBlinkService);
    // Browser-only, after the first render, so it never runs while pre-rendering.
    afterNextRender(() => favicon.start());
  }

  toggleMenu(): void {
    this.showMenu.update((open) => !open);
  }

  closeMenu(): void {
    this.showMenu.set(false);
  }
}
