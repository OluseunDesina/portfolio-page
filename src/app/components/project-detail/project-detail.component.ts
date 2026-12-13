import { Component, Input, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../data/projects';
import { SeoService } from '../../seo.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-detail.component.html',
})
export class ProjectDetailComponent {
  private readonly slugSignal = signal('');
  private readonly seo = inject(SeoService);

  @Input()
  set slug(value: string) {
    this.slugSignal.set(value);
  }
  get slug(): string {
    return this.slugSignal();
  }

  readonly project = computed(() => PROJECTS.find((p) => p.slug === this.slugSignal()));

  constructor() {
    effect(() => {
      const p = this.project();
      if (!p) return;
      this.seo.set({
        title: `${p.title} — case study · Adesina Emmanuel Oluwaseun`,
        description: p.description,
        path: `/projects/${p.slug}`,
      });
    });
  }
}
