import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../seo.service';

export const WEALTH_LINKS = {
  lite: 'https://selar.com/naira-wealth-tracker-lite',
  pro: 'https://selar.com/naira-wealth-tracker-pro',
  instagram: 'https://www.instagram.com/wealth.with.seun/',
  email: 'tanjirolabs@gmail.com',
} as const;

@Component({
  selector: 'app-wealth',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './wealth.component.html',
  host: { class: 'theme-wealth block' },
})
export class WealthComponent {
  readonly links = WEALTH_LINKS;

  readonly startCards = [
    {
      step: '01',
      title: 'See what you own',
      body: 'List your stocks, T-bills, savings and dollar assets in one place, and see your net worth in naira and dollars.',
      cta: 'Get the free tracker',
      href: WEALTH_LINKS.lite,
    },
    {
      step: '02',
      title: 'Plan where it goes',
      body: 'Log your portfolio month by month, work out real T-bill returns, and map a dollar retirement target.',
      cta: 'See the Pro tracker',
      href: WEALTH_LINKS.pro,
    },
    {
      step: '03',
      title: 'Learn as you go',
      body: 'Short, plain-English lessons on Nigerian investing: T-bills, dollar exposure and what inflation does to your money.',
      cta: 'Follow on Instagram',
      href: WEALTH_LINKS.instagram,
    },
  ];

  readonly liteFeatures = [
    'Track up to 10 holdings',
    'Net worth in naira and dollars',
    'Asset allocation at a glance',
    'Naira vs dollar split',
  ];

  readonly proFeatures = [
    'Track up to 50 holdings',
    'T-bill calculator that shows your true yield',
    'Monthly log with a growth chart',
    'Retirement path: a dollar target that accounts for a weakening naira',
  ];

  constructor() {
    inject(SeoService).set({
      title: 'Wealth with Seun — Naira Wealth Tracker',
      description:
        'Track your investments in naira and dollars. Get the free Naira Wealth Tracker for Excel and Google Sheets, plus plain-English lessons on Nigerian investing.',
      path: '/wealth',
      image: '/og-wealth.jpg',
    });
  }
}
