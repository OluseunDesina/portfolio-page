export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

/**
 * [PLACEHOLDER] Deliberately empty. The approved redesign plan marks
 * testimonials as owner-supplied content ("[PLACEHOLDER] until the owner
 * supplies them") — do not invent quotes or names here. The Testimonials
 * component renders a "coming soon" state when this array is empty.
 */
export const TESTIMONIALS: Testimonial[] = [];
