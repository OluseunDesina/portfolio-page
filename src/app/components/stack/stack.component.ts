import { Component } from '@angular/core';

@Component({
  selector: 'app-stack',
  standalone: true,
  template: `
    <p class="text-3xl font-semibold text-primary text-center underline">Top skills</p>
    <h2 class="mb-10 text-4xl lg:text-6xl font-extrabold text-center dark:text-white">See my expertise</h2>
    <ul class="flex flex-wrap gap-3 justify-center mt-10 max-w-3xl mx-auto px-6">
      @for (item of stack; track item) {
      <li class="font-mono text-sm bg-white dark:bg-slate-800 dark:text-white px-4 py-2 rounded-full shadow-md">
        {{ item }}
      </li>
      }
    </ul>
  `,
})
export class StackComponent {
  readonly stack = [
    'Angular (Signals, RxJS, NgRx)',
    'TypeScript',
    'React',
    'C# / .NET Core',
    'Nx monorepos',
    'Tailwind CSS',
    'AWS Amplify',
    'GitHub Actions',
  ];
}
