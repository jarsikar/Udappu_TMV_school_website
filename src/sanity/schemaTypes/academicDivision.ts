import { defineField, defineType } from 'sanity';

export const academicDivisionType = defineType({
  name: 'academicDivision',
  title: 'Academic Division / கல்விப் பிரிவு',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Display Order (வரிசை — 1 = முதல்)',
      type: 'number',
      description: '1 = shown first. Use 1, 2, 3, 4 for Primary → A/L',
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'titleTa',
      title: 'Division Name (Tamil - பிரிவின் பெயர்)',
      type: 'string',
      description: 'எ.கா. ஆரம்பப் பிரிவு / சாதாரண தரப் பிரிவு (O/L)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleEn',
      title: 'Division Name (English)',
      type: 'string',
      description: 'e.g., Primary Section / Senior Secondary (G.C.E. O/L)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gradeBadgeTa',
      title: 'Grades Badge (Tamil - தரங்கள்)',
      type: 'string',
      description: 'எ.கா. தரம் 1 முதல் தரம் 5 வரை',
    }),
    defineField({
      name: 'gradeBadgeEn',
      title: 'Grades Badge (English)',
      type: 'string',
      description: 'e.g., Grades 1 to 5',
    }),
    defineField({
      name: 'descriptionTa',
      title: 'Description (Tamil - விபரம்)',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Description (English)',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'subjectsTa',
      title: 'Key Subjects / Streams (Tamil - முக்கிய பாடங்கள்)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'subjectsEn',
      title: 'Key Subjects / Streams (English)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'image',
      title: 'Division Photo (பிரிவின் படம் - விரும்பினால்)',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'titleTa', subtitle: 'gradeBadgeEn', media: 'image', order: 'order' },
    prepare({ title, subtitle, media, order }: { title?: string; subtitle?: string; media?: any; order?: number }) {
      return {
        title: `${order ? order + '. ' : ''}${title || 'Academic Division'}`,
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
