export interface SpeakingEngagement {
  title: string;
  organization: string;
  role: string;
  dateRange: string;
  description?: string;
}

/** Source: resume "Organisations" section and the approved plan, section 5. */
export const SPEAKING: SpeakingEngagement[] = [
  {
    title: 'Leveraging Frontend Technologies to Drive Digital Transformation',
    organization: 'YabaCon Africa',
    role: 'Keynote Speaker',
    dateRange: '2023 – Present',
  },
  {
    title: 'Data Sharing in Angular Applications',
    organization: 'YabaCon Africa',
    role: 'Workshop Host',
    dateRange: '2023 – Present',
  },
  {
    title: 'Volunteer educator & facilitator',
    organization: 'The Ye Network',
    role: 'Volunteer Educator',
    dateRange: '2024 – Present',
    description: 'Training high school students on the fundamentals of web development (HTML, CSS, JavaScript) and career guidance in tech.',
  },
];
