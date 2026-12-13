import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'about',
    loadComponent: () => import('./components/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'wealth',
    loadComponent: () => import('./components/wealth/wealth.component').then((m) => m.WealthComponent),
  },
  {
    path: 'wealth/t-bill-calculator',
    loadComponent: () =>
      import('./components/t-bill-calculator/t-bill-calculator.component').then((m) => m.TBillCalculatorComponent),
  },
  {
    path: 'projects/:slug',
    loadComponent: () =>
      import('./components/project-detail/project-detail.component').then((m) => m.ProjectDetailComponent),
  },
  { path: '**', redirectTo: '' },
];
