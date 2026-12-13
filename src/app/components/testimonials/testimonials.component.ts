import { Component } from '@angular/core';
import { TESTIMONIALS } from '../../data/testimonials';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  template: `
    <section id="testimonials" class="py-16 px-10">
      <p class="text-3xl font-semibold text-primary text-center underline">Testimonials</p>
      <h2 class="mb-10 text-4xl lg:text-6xl font-extrabold text-center dark:text-white">What people say</h2>
      @if (testimonials.length) {
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        @for (t of testimonials; track t.name) {
        <blockquote class="bg-white dark:bg-slate-800 dark:text-white rounded-lg shadow-md p-6">
          <p class="text-sm italic">&ldquo;{{ t.quote }}&rdquo;</p>
          <footer class="mt-3 text-sm font-semibold">{{ t.name }} — {{ t.role }}, {{ t.company }}</footer>
        </blockquote>
        }
      </div>
      } @else {
      <p class="text-center dark:text-white/70">Testimonials coming soon.</p>
      }
    </section>
  `,
})
export class TestimonialsComponent {
  readonly testimonials = TESTIMONIALS;
}
