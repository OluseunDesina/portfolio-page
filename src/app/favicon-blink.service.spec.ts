import { TestBed, fakeAsync, tick, discardPeriodicTasks } from '@angular/core/testing';
import { FaviconBlinkService } from './favicon-blink.service';

describe('FaviconBlinkService', () => {
  let link: HTMLLinkElement;

  beforeEach(() => {
    link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.href = '/assets/favicon/favicon.svg';
    document.head.appendChild(link);
  });

  afterEach(() => link.remove());

  function mockReducedMotion(reduce: boolean): void {
    spyOn(window, 'matchMedia').and.returnValue({ matches: reduce } as MediaQueryList);
  }

  it('closes the eyes briefly every few seconds', fakeAsync(() => {
    mockReducedMotion(false);
    TestBed.inject(FaviconBlinkService).start();

    tick(4000);
    expect(link.href).toContain('favicon-blink.svg');
    tick(200);
    expect(link.href).toContain('favicon.svg');
    expect(link.href).not.toContain('blink');
    discardPeriodicTasks();
  }));

  it('does not animate for people who prefer reduced motion', fakeAsync(() => {
    mockReducedMotion(true);
    TestBed.inject(FaviconBlinkService).start();

    tick(10000);
    expect(link.href).not.toContain('blink');
  }));
});
