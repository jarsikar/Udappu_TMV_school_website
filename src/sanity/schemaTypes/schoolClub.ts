import { defineField, defineType } from 'sanity';

export const schoolClubType = defineType({
  name: 'schoolClub',
  title: 'Club & Society / மன்றம்',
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
      title: 'Club Name (Tamil - மன்றத்தின் பெயர்)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'nameEn',
      title: 'Club Name (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categoryTa',
      title: 'Category (Tamil - பிரிவு)',
      type: 'string',
    }),
    defineField({
      name: 'categoryEn',
      title: 'Category (English)',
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
      name: 'teacherInCharge',
      title: 'Teacher-in-Charge / Advisor (பொறுப்பாசிரியர் - விரும்பினால்)',
      type: 'string',
    }),
    defineField({
      name: 'activitiesTa',
      title: 'Key Activities (Tamil - முக்கிய நடவடிக்கைகள்)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'activitiesEn',
      title: 'Key Activities (English)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'image',
      title: 'Club Photo / Banner (மன்ற நிழற்படம் - விரும்பினால்)',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'nameTa', subtitle: 'nameEn', media: 'image', order: 'order' },
    prepare({ title, subtitle, media, order }: { title?: string; subtitle?: string; media?: any; order?: number }) {
      return {
        title: `${order ? order + '. ' : ''}${title || 'Club'}`,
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
