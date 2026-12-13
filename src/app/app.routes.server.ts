import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './data/projects';

/**
 * Every route is pre-rendered to its own index.html at build time, so link
 * previews (WhatsApp, LinkedIn, X, Instagram) and search engines see each
 * page's real title, description and share image without running JavaScript.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECTS.filter((p) => p.featured).map((p) => ({ slug: p.slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
