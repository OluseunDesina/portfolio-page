import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from '../hero/hero.component';
import { ProjectsComponent } from '../projects/projects.component';
import { ContactComponent } from '../contact/contact.component';
import { SeoService } from '../../seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, HeroComponent, ProjectsComponent, ContactComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  constructor() {
    inject(SeoService).set({
      title: 'Adesina Emmanuel Oluwaseun — Engineering Manager',
      description:
        'Adesina Emmanuel Oluwaseun, Engineering Manager and senior Angular engineer. Selected work across fintech and transport products used by 200,000+ people.',
      path: '/',
    });
  }
}
