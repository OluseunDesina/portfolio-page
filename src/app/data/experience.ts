import { ExperienceEntry } from './experience.model';

/** Source: resume (Adesina Oluwaseun.pdf) and the approved redesign plan, section 6. */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Engineering Manager',
    company: 'SID Digital',
    dateRange: '08/2023 – Present',
    highlights: [
      'Leads the Angular frontend team, driving delivery of scalable fintech and transport solutions.',
      'Architected and delivered SecurePay (offline payment infrastructure) and Breeze (transport ticketing platform), supporting 200,000+ users and 5,000+ daily active users.',
      'Defined and enforced frontend architecture standards, improving code consistency and maintainability.',
      'Introduced structured PR workflows and automated CI/CD pipelines, reducing merge conflicts by 70%.',
      'Mentored engineers across multiple experience levels.',
    ],
  },
  {
    role: 'Senior Frontend Developer',
    company: 'Software Business Solution Consulting',
    dateRange: '01/2023 – 08/2023',
    highlights: [
      'Built enterprise-grade Angular applications for insurance claims management.',
      'Developed a drag-and-drop scheduling system (Angular + PrimeNG) replacing manual Excel workflows.',
      'Integrated Quill-based text editing with a custom toolbar and file upload support.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Wakanow',
    dateRange: '03/2022 – 08/2023',
    highlights: [
      'Rebuilt the Visa Application module using Angular and Bootstrap.',
      'Supported the flight booking platform UI revamp, improving page load time and UX.',
      'Implemented reusable components and lazy-loaded routes to reduce bundle size.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'AXA Mansard',
    dateRange: '11/2021 – 02/2022',
    location: 'Nigeria',
    highlights: [
      'Built modules for the in-house insurance platform with real-time updates and robust authentication.',
      'Applied Tailwind CSS for styling consistency across the application.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'SecureID Limited',
    dateRange: '07/2019 – 10/2021',
    highlights: [
      'Led a frontend team while contributing to full-stack development with Angular and ASP.NET.',
      'Designed and built SecurePay and Breeze, used by thousands daily.',
      'Built reusable SDKs and stateful Angular apps using NgRx and an Nx monorepo.',
    ],
  },
];
