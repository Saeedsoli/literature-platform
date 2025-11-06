import type { SanitySlug } from './sanity';

export interface Podcast {
  _id: string;
  _type: 'podcast';
  title: string;
  episodeNumber: number;
  slug: SanitySlug;
  publishedAt: string;
  summary: string;
  audioUrl: string;
  duration: number;
  showNotes?: any[]; // Sanity Portable Text
}