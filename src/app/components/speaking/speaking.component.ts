import { Component } from '@angular/core';
import { SPEAKING } from '../../data/speaking';

@Component({
  selector: 'app-speaking',
  standalone: true,
  template: `
    <section id="speaking" class="py-16 px-10 bg-white dark:bg-slate-900">
      <p class="text-3xl font-semibold text-primary text-center underline">Speaking &amp; community</p>
      <h2 class="mb-10 text-4xl lg:text-6xl font-extrabold text-center dark:text-white">Beyond the code</h2>
      <ul class="max-w-3xl mx-auto flex flex-col gap-6">
        @for (item of speaking; track item.title) {
        <li class="dark:text-white">
          <p class="text-sm font-mono text-primary">{{ item.role }} · {{ item.organization }} · {{ item.dateRange }}</p>
          <h3 class="text-lg font-bold">{{ item.title }}</h3>
          @if (item.description) {
          <p class="text-sm mt-1">{{ item.description }}</p>
          }
        </li>
        }
      </ul>
    </section>
  `,
})
export class SpeakingComponent {
  readonly speaking = SPEAKING;
}
