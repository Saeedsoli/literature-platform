import { groq } from 'next-sanity'

// Query to fetch a single chapter 16 document
export const chapter16Query = groq`
  *[_type == "chapter16"][0] {
    title,
    subtitle,
    content
  }
`

// Query to fetch all book supplements, ordered by the related chapter number
export const bookSupplementsQuery = groq`
  *[_type == "bookSupplement"] | order(relatedChapter asc) {
    _id,
    title,
    "slug": slug.current,
    relatedChapter,
    supplementType,
    summary
  }
`

// Query to fetch a single book supplement by its slug
export const bookSupplementBySlugQuery = groq`
  *[_type == "bookSupplement" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    relatedChapter,
    supplementType,
    summary,
    mainContent
  }
`

// Query to fetch all articles, ordered by publication date
export const articlesQuery = groq`
  *[_type == "article"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    "author": author->{name, "slug": slug.current},
    publishedAt,
    excerpt,
    mainImage
  }
`

// Query to fetch a single article by its slug
export const articleBySlugQuery = groq`
  *[_type == "article" && slug.current == $slug][0] {
    title,
    "author": author->{name, "slug": slug.current, image},
    publishedAt,
    body,
    tags
  }
`

// Query to fetch all podcast episodes, ordered by episode number
export const podcastsQuery = groq`
  *[_type == "podcast"] | order(episodeNumber desc) {
    _id,
    title,
    "slug": slug.current,
    episodeNumber,
    publishedAt,
    summary,
    "audioUrl": audioFile.asset->url
  }
`