import { defineField, defineType } from 'sanity'
import { PlayIcon } from '@sanity/icons'

export default defineType({
  name: 'podcast',
  title: 'پادکست',
  type: 'document',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'عنوان اپیزود',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'episodeNumber',
      title: 'شماره اپیزود',
      type: 'number',
    }),
    defineField({
      name: 'slug',
      title: 'اسلاگ (Slug)',
      type: 'slug',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'تاریخ انتشار',
      type: 'datetime',
    }),
    defineField({
      name: 'summary',
      title: 'خلاصه اپیزود',
      type: 'text',
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'audioFile',
      title: 'فایل صوتی',
      type: 'file',
      options: {
        accept: 'audio/*',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'مدت زمان (به ثانیه)',
      type: 'number',
    }),
    defineField({
      name: 'showNotes',
      title: 'یادداشت‌های اپیزود (Show Notes)',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
})