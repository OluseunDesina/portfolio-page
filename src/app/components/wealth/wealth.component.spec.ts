import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { WealthComponent, WEALTH_LINKS } from './wealth.component';

describe('WealthComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [WealthComponent], providers: [provideRouter([])] }).compileComponents();
  });

  it('uses the green wealth theme', () => {
    const fixture = TestBed.createComponent(WealthComponent);
    expect((fixture.nativeElement as HTMLElement).classList).toContain('theme-wealth');
  });

  it('points the main call to action at the free Lite tracker on Selar', () => {
    const fixture = TestBed.createComponent(WealthComponent);
    fixture.detectChanges();
    const first = (fixture.nativeElement as HTMLElement).querySelector('a.btn-primary') as HTMLAnchorElement;

    expect(first.href).toBe(WEALTH_LINKS.lite);
    expect(first.rel).toContain('noopener');
  });

  it('links Pro to Selar without hard-coding a price', () => {
    const fixture = TestBed.createComponent(WealthComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector(`a[href="${WEALTH_LINKS.pro}"]`)).toBeTruthy();
    expect(compiled.textContent).not.toMatch(/₦\s?(5,000|7,500)/);
  });

  it('shows the not-financial-advice disclaimer', () => {
    const fixture = TestBed.createComponent(WealthComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Education, not financial advice');
  });

  it('links to the T-bill calculator', () => {
    const fixture = TestBed.createComponent(WealthComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('a[href="/wealth/t-bill-calculator"]')).toBeTruthy();
  });

  it('sets its own page title', () => {
    TestBed.createComponent(WealthComponent);
    expect(TestBed.inject(Title).getTitle()).toContain('Wealth with Seun');
  });
});
