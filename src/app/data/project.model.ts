export interface Project {
  /** URL-safe identifier, also used for the case-study route (Phase 3). */
  slug: string;
  title: string;
  /** Short summary. Real copy pending for projects without confirmed detail. */
  description: string;
  role?: string;
  stack?: string[];
  /** The problem this project solved. Case-study content — only set where confirmed. */
  problem?: string;
  /** Key architectural/product decisions made. Case-study content. */
  keyDecisions?: string[];
  /** Measurable outcome, e.g. user counts. Only populated where confirmed. */
  outcome?: string;
  /** Public URL. Omitted when the site is offline, which hides the live-site links. */
  liveUrl?: string;
  /** Relative path to a screenshot. Undefined until Phase 5 owner assets land — render a placeholder tile instead. */
  screenshotUrl?: string;
  featured: boolean;
}
