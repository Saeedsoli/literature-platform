import type { SanityImage, SanitySlug } from './sanity';

export interface Author {
  _id: string;
  _type: 'author';
  name: string;
  slug: SanitySlug;
  image: SanityImage;
  bio?: any[]; // Sanity Portable Text
}