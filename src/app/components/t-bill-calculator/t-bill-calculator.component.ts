import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../seo.service';
import { WEALTH_LINKS } from '../wealth/wealth.component';
import { calculateTBill } from '../wealth/t-bill';

const naira = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 });

@Component({
  selector: 'app-t-bill-calculator',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './t-bill-calculator.component.html',
  host: { class: 'theme-wealth block' },
})
export class TBillCalculatorComponent {
  readonly links = WEALTH_LINKS;
  readonly tenors = [91, 182, 364];

  readonly faceValue = signal(1_000_000);
  readonly discountRatePct = signal(18.5);
  readonly tenorDays = signal(364);
  readonly nairaWeakeningPct = signal(5);

  readonly result = computed(() =>
    calculateTBill({
      faceValue: this.faceValue(),
      discountRatePct: this.discountRatePct(),
      tenorDays: this.tenorDays(),
      nairaWeakeningPct: this.nairaWeakeningPct(),
    }),
  );

  constructor() {
    inject(SeoService).set({
      title: 'T-Bill Calculator Nigeria: true yield from the discount rate · Wealth with Seun',
      description:
        'Free Nigerian Treasury bill calculator. Enter the discount rate and tenor to see what you pay, what you earn, your true yield, and your return in dollars.',
      path: '/wealth/t-bill-calculator',
      image: '/og-wealth.jpg',
    });
  }

  /** Reads a number from an input event; empty or invalid input becomes NaN so the result hides. */
  read(event: Event): number {
    const raw = (event.target as HTMLInputElement).value.replace(/,/g, '');
    return raw.trim() === '' ? NaN : Number(raw);
  }

  money(value: number): string {
    return '₦' + naira.format(value);
  }

  pct(fraction: number): string {
    return (fraction * 100).toFixed(1) + '%';
  }
}
