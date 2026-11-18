import { defineField, defineType } from 'sanity';

export const historicalMilestoneType = defineType({
  name: 'historicalMilestone',
  title: 'Historical Milestone (வரலாற்று மைல்கல்)',
  type: 'document',
  groups: [
    { name: 'tamil', title: 'தமிழ் (Tamil)', default: true },
    { name: 'english', title: 'English' },
  ],
  fields: [
    defineField({
      name: 'year',
      title: 'Year (ஆண்டு / வருடம்)',
      type: 'string',
      group: ['tamil', 'english'],
      description: 'எ.கா: 1903, 1950, 1985, 2003, 2026',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleTa',
      title: 'Milestone Event Title (Tamil)',
      type: 'string',
      group: 'tamil',
      description: 'எ.கா: பாடசாலை தோற்றம்',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleEn',
      title: 'Milestone Event Title (English)',
      type: 'string',
      group: 'english',
      description: 'e.g., School Foundation',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descriptionTa',
      title: 'Event Details (Tamil)',
      type: 'text',
      rows: 3,
      group: 'tamil',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Event Details (English)',
      type: 'text',
      rows: 3,
      group: 'english',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      year: 'year',
      titleTa: 'titleTa',
      titleEn: 'titleEn',
    },
    prepare({ year, titleTa, titleEn }) {
      return {
        title: `${year || ''} — ${titleTa || titleEn || 'Milestone'}`,
        subtitle: titleEn || '',
      };
    },
  },
});
