import { defineField, defineType } from 'sanity'
import { LockIcon } from '@sanity/icons'

export default defineType({
  name: 'chapter16',
  title: 'فصل ۱۶ (مخفی)',
  type: 'document',
  icon: LockIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'عنوان فصل',
      type: 'string',
      validation: (Rule) => Rule.required(),
      initialValue: 'فصل شانزدهم: هنر شکستن قوانین',
    }),
    defineField({
      name: 'subtitle',
      title: 'زیرعنوان',
      type: 'string',
    }),
    defineField({
      name: 'content',
      title: 'محتوای فصل',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
            ],
          },
        },
        {
          type: 'image',
          options: { hotspot: true },
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'version',
      title: 'نسخه',
      type: 'number',
      description: 'برای ردیابی تغییرات در آینده.',
      initialValue: 1,
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title: title || 'فصل ۱۶ بدون عنوان',
        subtitle: 'محتوای صفحه مخفی',
      }
    },
  },
})