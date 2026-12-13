export interface ExperienceEntry {
  role: string;
  company: string;
  /** e.g. "08/2023 – Present" */
  dateRange: string;
  location?: string;
  highlights: string[];
}
