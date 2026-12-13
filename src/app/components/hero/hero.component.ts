import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly stack = ['Angular', 'TypeScript', 'NgRx', 'Nx', '.NET', 'React', 'AWS', 'Tailwind'];
}
