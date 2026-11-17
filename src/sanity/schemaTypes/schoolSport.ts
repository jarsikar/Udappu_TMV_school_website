import { defineField, defineType } from 'sanity';

export const schoolSportType = defineType({
  name: 'schoolSport',
  title: 'Sport & Athletics / விளையாட்டு',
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
      title: 'Sport Name (Tamil - விளையாட்டின் பெயர்)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'nameEn',
      title: 'Sport Name (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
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
      name: 'achievementsTa',
      title: 'Key Achievement (Tamil - பிரதான சாதனை)',
      type: 'string',
    }),
    defineField({
      name: 'achievementsEn',
      title: 'Key Achievement (English)',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Sport Photo (விளையாட்டு நிழற்படம்)',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'nameTa', subtitle: 'achievementsEn', media: 'image', order: 'order' },
    prepare({ title, subtitle, media, order }: { title?: string; subtitle?: string; media?: any; order?: number }) {
      return {
        title: `${order ? order + '. ' : ''}${title || 'Sport'}`,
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
