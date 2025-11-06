import type { SanitySlug } from './sanity';

export interface BookSupplement {
  _id: string;
  _type: 'bookSupplement';
  title: string;
  slug: SanitySlug;
  relatedChapter: number;
  supplementType: 'example_analysis' | 'creative_exercise' | 'supplementary_diagram' | 'faq';
  summary: string;
  mainContent: any[]; // Sanity Portable Text
  publishedAt: string;
}