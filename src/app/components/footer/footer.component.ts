import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="border-t border-ink/10 bg-white">
      <div class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="text-sm text-ink/60">Have a project or a role in mind?</p>
          <a href="mailto:reachouttoseun@gmail.com"
            class="mt-1 block text-2xl font-bold tracking-tight hover:text-[#2346D8] md:text-3xl">reachouttoseun&#64;gmail.com</a>
        </div>
        <ul class="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <li><a href="https://github.com/OluseunDesina" target="_blank" rel="noopener" class="hover:underline">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/oluwaseundesina/" target="_blank" rel="noopener" class="hover:underline">LinkedIn</a></li>
          <li><a href="https://x.com/aproko_dev" target="_blank" rel="noopener" class="hover:underline">X</a></li>
          <li><a href="https://wa.me/2347089306018" target="_blank" rel="noopener" class="whatsapp-link hover:underline">WhatsApp</a></li>
          <li><a routerLink="/wealth" class="hover:underline">Wealth with Seun</a></li>
        </ul>
      </div>
      <p class="mx-auto max-w-6xl px-6 pb-8 text-xs text-ink/50">&copy; {{ year }} Adesina Emmanuel Oluwaseun</p>
    </footer>
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear().toString();
}
