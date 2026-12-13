import { Project } from './project.model';

/**
 * Source: the approved redesign plan (section 1 "Featured projects" / "Other
 * projects") and the existing live app's portfolio list for URLs. Role/stack/
 * outcome are only filled in where confirmed by the plan or resume — the rest
 * are left honestly blank rather than invented, pending owner confirmation.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'securepay',
    title: 'SecurePay',
    description: 'Offline payment infrastructure.',
    role: 'Architected the frontend and led delivery',
    stack: ['Angular', 'NgRx', '.NET Core', 'Nx'],
    problem: 'Payment processing needed to keep working for agents without a reliable internet connection.',
    keyDecisions: [
      'Built as an offline-first payment infrastructure',
      'NgRx for predictable state management across the app',
      'Nx monorepo to share code between SecurePay and Breeze',
      'Structured PR workflows and automated CI/CD, cutting merge conflicts by 70%',
    ],
    outcome: 'Together with Breeze: 200,000+ users, 5,000+ daily active users',
    liveUrl: 'https://getsecurepay.ai/',
    screenshotUrl: '/assets/projects/securepay.jpg',
    featured: true,
  },
  {
    slug: 'breeze',
    title: 'Breeze',
    description: 'Transport ticketing platform.',
    role: 'Architected the frontend and led delivery',
    stack: ['Angular', 'NgRx', '.NET Core', 'Nx'],
    problem: 'Transport ticketing needed a scalable platform to serve a high volume of daily commuters.',
    keyDecisions: [
      'NgRx for predictable state management across the app',
      'Nx monorepo to share code between Breeze and SecurePay',
      'Structured PR workflows and automated CI/CD, cutting merge conflicts by 70%',
    ],
    outcome: 'Together with SecurePay: 200,000+ users, 5,000+ daily active users',
    liveUrl: 'https://nrc.tps.ng/',
    screenshotUrl: '/assets/projects/breeze.jpg',
    featured: true,
  },
  {
    slug: 'smartscribbl',
    title: 'SmartScribbl',
    description: 'Grammar and sentence-rephrasing writing assistant, with scroll-to-suggestion and correction navigation.',
    role: 'Built solo (02/2025 – 08/2025)',
    stack: ['Angular', 'Quill'],
    problem: 'Writers needed grammar and rephrasing suggestions without losing their place in a long document.',
    keyDecisions: [
      'Quill as the rich-text editing foundation',
      'Scroll-to-suggestion navigation so corrections stay anchored to their location in the text',
    ],
    featured: true,
  },
  {
    slug: 'kalabash-54',
    title: 'Kalabash 54',
    description: 'Project details pending — role, stack and outcome to be confirmed.',
    liveUrl: 'https://www.kalabash54.com/',
    screenshotUrl: '/assets/projects/kalabash-54.jpg',
    featured: true,
  },
  {
    slug: 'pally',
    title: 'Pally',
    description: 'Project details pending — role, stack and outcome to be confirmed.',
    featured: true,
  },
  {
    slug: 'taxset',
    title: 'Taxset',
    description: 'Project details pending — role, stack and outcome to be confirmed.',
    featured: true,
  },
  {
    slug: 'bucca',
    title: 'Bucca',
    description: 'Project details pending — role, stack and outcome to be confirmed.',
    liveUrl: 'https://secureid.bucca.com.ng/#/',
    featured: false,
  },
  {
    slug: 'insight',
    title: 'Insight',
    description: 'Project details pending — role, stack and outcome to be confirmed.',
    liveUrl: 'https://secureid.sidinsight.com.ng/#/',
    featured: false,
  },
  {
    slug: 'securefare',
    title: 'SecureFare',
    description: 'Project details pending — role, stack and outcome to be confirmed.',
    liveUrl: 'https://nrc-report.tps.ng/',
    featured: false,
  },
  {
    slug: 'codessy',
    title: 'Codessy',
    description: 'Project details pending — role, stack and outcome to be confirmed.',
    liveUrl: 'https://codessy.io/',
    featured: false,
  },
  {
    slug: 'door-to-door',
    title: 'Door to Door',
    description: 'Project details pending — role, stack and outcome to be confirmed.',
    liveUrl: 'https://d2d-frontend-dev.secureid-digital.com.ng/',
    featured: false,
  },
];
