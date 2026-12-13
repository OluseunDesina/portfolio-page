import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../data/projects';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  private readonly featured = PROJECTS.filter((p) => p.featured);

  readonly largeProjects = this.featured.slice(0, 2);
  readonly mediumProjects = this.featured.slice(2);
  readonly otherProjects = PROJECTS.filter((p) => !p.featured);
}
