import { Component } from '@angular/core';
import { EXPERIENCE } from '../../data/experience';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  readonly experience = EXPERIENCE;
}
