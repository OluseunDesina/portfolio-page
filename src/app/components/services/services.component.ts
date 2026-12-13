import { Component } from '@angular/core';
import { SERVICES } from '../../data/services';

@Component({
  selector: 'app-services',
  standalone: true,
  template: `
    <section id="services" class="py-16 px-10">
      <p class="text-3xl font-semibold text-primary text-center underline">Services</p>
      <h2 class="mb-10 text-4xl lg:text-6xl font-extrabold text-center dark:text-white">How I can help</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        @for (service of services; track service.title) {
        <div class="bg-white dark:bg-slate-800 dark:text-white rounded-lg shadow-md p-6">
          <h3 class="text-lg font-bold mb-2">{{ service.title }}</h3>
          <p class="text-sm">{{ service.description }}</p>
        </div>
        }
      </div>
    </section>
  `,
})
export class ServicesComponent {
  readonly services = SERVICES;
}
