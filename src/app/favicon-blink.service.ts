import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { DestroyRef, Injectable, PLATFORM_ID, inject } from '@angular/core';

const OPEN = '/assets/favicon/favicon.svg';
const SHUT = '/assets/favicon/favicon-blink.svg';
const BLINK_EVERY_MS = 4000;
const EYES_SHUT_MS = 160;

/**
 * Makes the caricature favicon blink by briefly swapping the SVG icon for a
 * closed-eyes version. Browsers don't animate favicons themselves, so this is
 * the only cross-browser way. Skipped for prefers-reduced-motion, paused while
 * the tab is hidden, and a no-op during pre-rendering.
 */
@Injectable({ providedIn: 'root' })
export class FaviconBlinkService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  start(): void {
    if (!this.isBrowser) return;
    const win = this.document.defaultView;
    if (!win || win.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const icon = this.document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
    if (!icon) return;

    // Warm the cache so the first blink doesn't flash an empty icon.
    new Image().src = SHUT;

    let reopen: ReturnType<typeof setTimeout> | undefined;
    const timer = setInterval(() => {
      if (this.document.hidden) return;
      icon.href = SHUT;
      reopen = setTimeout(() => (icon.href = OPEN), EYES_SHUT_MS);
    }, BLINK_EVERY_MS);

    this.destroyRef.onDestroy(() => {
      clearInterval(timer);
      clearTimeout(reopen);
      icon.href = OPEN;
    });
  }
}
