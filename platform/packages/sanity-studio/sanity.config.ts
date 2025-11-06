import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'

// Import your schemas here
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'default',
  title: 'Literature Platform Studio',

  // Get these from your Sanity project dashboard or .env.local file
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || '',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool(), 
    visionTool() // A tool for testing GROQ queries
  ],

  schema: {
    types: schemaTypes,
  },
})