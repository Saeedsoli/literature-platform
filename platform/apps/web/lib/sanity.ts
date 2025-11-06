import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

// Configuration for the Sanity client
const config = {
  // Find your project ID and dataset in your `sanity.json` in your studio project
  // or at manage.sanity.io
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-03-01',
  
  // Set useCdn to `false` if you want to ensure the freshest data.
  // `false` is recommended for server-side fetching (SSG, SSR, ISR)
  // `true` is good for client-side fetching to leverage the CDN.
  useCdn: process.env.NODE_ENV === 'production',
}

// Set up the client for fetching data in the getProps page functions
export const client = createClient(config)

// Helper function for generating Image URLs with only the asset reference data in your documents.
const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  if (!source) {
    // Return a placeholder or a default image URL if the source is not available
    return 'https://placehold.co/800x600/e0f2fe/0284c7?text=Image+Not+Found';
  }
  return builder.image(source)
}