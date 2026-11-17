import { defineField, defineType } from 'sanity';

export const schoolFacilityType = defineType({
  name: 'schoolFacility',
  title: 'School Facility / வளாக வசதி',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Display Order (வரிசை — 1 = முதல்)',
      type: 'number',
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'nameTa',
      title: 'Facility Name (Tamil - வசதியின் பெயர்)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'nameEn',
      title: 'Facility Name (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagTa',
      title: 'Badge Tag (Tamil - வகை)',
      type: 'string',
    }),
    defineField({
      name: 'tagEn',
      title: 'Badge Tag (English)',
      type: 'string',
    }),
    defineField({
      name: 'descriptionTa',
      title: 'Description (Tamil - விபரம்)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Description (English)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'featuresTa',
      title: 'Key Features (Tamil - சிறப்பம்சங்கள்)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'featuresEn',
      title: 'Key Features (English)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'image',
      title: 'Facility Photo (வசதியின் நிழற்படம்)',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'nameTa', subtitle: 'nameEn', media: 'image', order: 'order' },
    prepare({ title, subtitle, media, order }: { title?: string; subtitle?: string; media?: any; order?: number }) {
      return {
        title: `${order ? order + '. ' : ''}${title || 'Facility'}`,
        subtitle: subtitle || '',
        media,
      };
    },
  },
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
});
