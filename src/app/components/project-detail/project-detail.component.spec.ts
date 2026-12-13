import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectDetailComponent } from './project-detail.component';
import { PROJECTS } from '../../data/projects';

describe('ProjectDetailComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the matching project for a known slug', () => {
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentInstance.slug = 'securepay';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('SecurePay');
    expect(compiled.textContent).toContain('Problem');
  });

  it('shows a not-found state for an unknown slug instead of crashing', () => {
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentInstance.slug = 'does-not-exist';

    expect(() => fixture.detectChanges()).not.toThrow();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Project not found');
  });

  it('shows a "details pending" note for projects without confirmed case-study content', () => {
    const projectWithoutDetail = PROJECTS.find((p) => p.featured && !p.problem);
    expect(projectWithoutDetail).withContext('expected at least one featured project without confirmed detail').toBeDefined();

    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentInstance.slug = projectWithoutDetail!.slug;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('pending');
  });
});
