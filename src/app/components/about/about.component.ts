import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EXPERIENCE } from '../../data/experience';
import { SPEAKING } from '../../data/speaking';
import { POSTS } from '../../data/posts';
import { SeoService } from '../../seo.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  readonly experience = EXPERIENCE;
  readonly speaking = SPEAKING;
  readonly posts = POSTS;

  readonly principles = [
    {
      n: '01',
      title: 'Standards before speed',
      body: 'Shared frontend architecture standards, a PR checklist and a clear Definition of Done, so quality doesn\'t depend on who wrote the code.',
    },
    {
      n: '02',
      title: 'Reviews that teach',
      body: 'A structured PR workflow and automated CI/CD that cut our merge conflicts by 70%. Review comments explain the why, not just the fix.',
    },
    {
      n: '03',
      title: 'Commitments we keep',
      body: 'Sprint plans sized to real capacity, delivery tracked against what we committed, and risks raised early instead of at the deadline.',
    },
    {
      n: '04',
      title: 'Growing people',
      body: 'Regular 1:1s and mentoring for engineers at every level. Outside work, I teach web development to secondary school students with The Ye Network.',
    },
  ];

  constructor() {
    inject(SeoService).set({
      title: 'About — Adesina Emmanuel Oluwaseun',
      description:
        'Engineering Manager leading Angular teams on fintech and transport products. Experience, speaking engagements and writing.',
      path: '/about',
    });
  }
}
