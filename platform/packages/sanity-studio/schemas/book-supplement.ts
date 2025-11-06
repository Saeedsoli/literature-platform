import { defineField, defineType } from 'sanity'
import { BookIcon } from '@sanity/icons'

export default defineType({
  name: 'bookSupplement',
  title: 'محتوای تکمیلی کتاب',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'عنوان',
      type: 'string',
      description: 'مثال: تفسیر عمیق مثال‌های فصل ۵',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'اسلاگ (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      description: 'برای ساختن آدرس صفحه استفاده می‌شود.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'relatedChapter',
      title: 'فصل مرتبط در کتاب',
      type: 'number',
      description: 'این محتوا مربوط به کدام فصل از کتاب اصلی است؟',
      validation: (Rule) => Rule.min(1).max(15),
    }),
    defineField({
      name: 'supplementType',
      title: 'نوع محتوای تکمیلی',
      type: 'string',
      options: {
        list: [
          { title: 'تفسیر مثال', value: 'example_analysis' },
          { title: 'تمرین خلاقانه', value: 'creative_exercise' },
          { title: 'دیاگرام تکمیلی', value: 'supplementary_diagram' },
          { title: 'پاسخ به سوالات متداول', value: 'faq' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'خلاصه',
      type: 'text',
      rows: 3,
      description: 'یک توضیح کوتاه که در لیست‌ها نمایش داده می‌شود.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mainContent',
      title: 'محتوای اصلی',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'caption',
              title: 'توضیح تصویر (Caption)',
              type: 'string',
            }),
            defineField({
              name: 'alt',
              title: 'متن جایگزین (Alt Text)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'تاریخ انتشار',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      chapter: 'relatedChapter',
      type: 'supplementType',
    },
    prepare({ title, chapter, type }) {
      const typeText = 
        type === 'example_analysis' ? 'تفسیر' :
        type === 'creative_exercise' ? 'تمرین' :
        type === 'supplementary_diagram' ? 'دیاگرام' : 'FAQ';
      
      return {
        title: title,
        subtitle: `فصل ${chapter} - نوع: ${typeText}`,
      }
    },
  },
})