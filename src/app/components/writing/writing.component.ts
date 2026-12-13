import { Component } from '@angular/core';
import { POSTS } from '../../data/posts';

@Component({
  selector: 'app-writing',
  standalone: true,
  template: `
    <section id="writing" class="py-16 px-10 bg-white dark:bg-slate-900">
      <p class="text-3xl font-semibold text-primary text-center underline">Writing</p>
      <h2 class="mb-10 text-4xl lg:text-6xl font-extrabold text-center dark:text-white">Notes &amp; articles</h2>
      <ul class="max-w-2xl mx-auto flex flex-col gap-3">
        @for (post of posts; track post.url) {
        <li>
          <a [href]="post.url" target="_blank" rel="noopener"
            class="underline hover:no-underline dark:text-white">{{ post.title }}</a>
        </li>
        }
      </ul>
    </section>
  `,
})
export class WritingComponent {
  readonly posts = POSTS;
}
