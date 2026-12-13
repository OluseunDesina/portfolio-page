import { Component } from '@angular/core';

@Component({
  selector: 'app-stats',
  standalone: true,
  template: `
    <h2 class="sr-only">At a glance</h2>
    <div class="flex justify-center gap-1">
      <div class="stat-card">
        <p class="text-6xl lg:text-7xl font-bold">6+</p>
        <p class="text-[1.25rem]">Years of experience</p>
      </div>
      <div class="stat-card">
        <p class="text-6xl lg:text-7xl font-bold">50+</p>
        <p class="text-[1.25rem]">Projects completed</p>
      </div>
    </div>
  `,
})
export class StatsComponent {}
