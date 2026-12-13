import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectsComponent } from './projects.component';
import { PROJECTS } from '../../data/projects';

describe('ProjectsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('creates', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('puts the first two featured projects in the top row', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    const app = fixture.componentInstance;
    const featured = PROJECTS.filter((p) => p.featured);

    expect(app.largeProjects.length).toBe(2);
    expect(app.largeProjects).toEqual(featured.slice(0, 2));
  });

  it('puts the remaining featured projects after them', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    const app = fixture.componentInstance;
    const featured = PROJECTS.filter((p) => p.featured);

    expect(app.mediumProjects).toEqual(featured.slice(2));
  });

  it('splits out non-featured projects into the "more work" list', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    const app = fixture.componentInstance;

    expect(app.otherProjects.length).toBe(PROJECTS.filter((p) => !p.featured).length);
    expect(app.otherProjects.every((p) => !p.featured)).toBeTrue();
  });

  it('renders a card for every featured project with a case study and visit link', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const app = fixture.componentInstance;

    const cards = compiled.querySelectorAll('article.project-card');
    expect(cards.length).toBe(app.largeProjects.length + app.mediumProjects.length);

    const firstCard = cards[0];
    expect(firstCard.querySelector('h3')?.textContent).toContain(app.largeProjects[0].title);
    expect(firstCard.querySelectorAll('a').length).toBeGreaterThanOrEqual(2);
  });

  it('shows a placeholder instead of an image when a project has no screenshot yet', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Screenshot coming soon');
  });

  it('hides the live-site link for projects whose site is offline', () => {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    const cards = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('article.project-card'));

    for (const project of PROJECTS.filter((p) => p.featured)) {
      const card = cards.find((c) => c.querySelector('h3')?.textContent?.includes(project.title))!;
      const hasLiveLink = Array.from(card.querySelectorAll('a')).some((a) => a.textContent?.includes('Live site'));
      expect(hasLiveLink).withContext(project.title).toBe(!!project.liveUrl);
    }
  });
});
