import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AboutComponent } from './about.component';
import { EXPERIENCE } from '../../data/experience';
import { SPEAKING } from '../../data/speaking';
import { POSTS } from '../../data/posts';

describe('AboutComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('lists every experience entry, speaking engagement and post', () => {
    const fixture = TestBed.createComponent(AboutComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    EXPERIENCE.forEach((e) => expect(text).toContain(e.company));
    SPEAKING.forEach((s) => expect(text).toContain(s.title));
    POSTS.forEach((p) => expect(text).toContain(p.title));
  });
});
