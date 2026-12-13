export interface Service {
  title: string;
  description: string;
}

/**
 * Source: approved redesign plan, section 5 ("Services") — wording marked
 * "proposed, owner to confirm" there. Not yet confirmed as final copy.
 */
export const SERVICES: Service[] = [
  {
    title: 'Angular architecture & migrations',
    description: 'Standalone components, signals, and version upgrades done safely, one step at a time.',
  },
  {
    title: 'Frontend team leadership',
    description: 'Engineering standards, PR workflows, and mentoring that scale a team without slowing it down.',
  },
  {
    title: 'Fintech & dashboard product builds',
    description: 'End-to-end delivery of payment, ticketing, and internal-tooling products used daily by thousands.',
  },
];
