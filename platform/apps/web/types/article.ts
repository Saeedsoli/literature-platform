import type { SanityImage, SanitySlug } from './sanity';
import type { Author } from './author';

export interface Article {
  _id: string;
  _type: 'article';
  title: string;
  slug: SanitySlug;
  author: Author;
  publishedAt: string;
  excerpt: string;
  mainImage: SanityImage;
  body: any[]; // Sanity Portable Text
  tags?: string[];
}