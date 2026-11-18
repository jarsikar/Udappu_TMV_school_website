import { defineField, defineType } from 'sanity';

export const registryCardType = defineType({
  name: 'registryCard',
  title: 'Official Registry Card (பதிவு விபரம்)',
  type: 'document',
  groups: [
    { name: 'tamil', title: 'தமிழ் (Tamil)', default: true },
    { name: 'english', title: 'English' },
  ],
  fields: [
    defineField({
      name: 'order',
      title: 'Display Order (வரிசை — 1 = முதல்)',
      type: 'number',
      group: ['tamil', 'english'],
      initialValue: 1,
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'titleTa',
      title: 'Card Title (Tamil)',
      type: 'string',
      group: 'tamil',
      description: 'எ.கா: அரச கல்விப் பதிவு & விபரங்கள்',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleEn',
      title: 'Card Title (English)',
      type: 'string',
      group: 'english',
      description: 'e.g., Government Registry & Credentials',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitleTa',
      title: 'Subtitle / Authority (Tamil)',
      type: 'string',
      group: 'tamil',
    }),
    defineField({
      name: 'subtitleEn',
      title: 'Subtitle / Authority (English)',
      type: 'string',
      group: 'english',
    }),
    defineField({
      name: 'icon',
      title: 'Icon (சின்னம்)',
      type: 'string',
      group: ['tamil', 'english'],
      options: {
        list: [
          { title: '📄 File / Credentials (பதிவு)', value: 'fileText' },
          { title: '🏛️ Building / Hierarchy (நிர்வாகம்)', value: 'building' },
          { title: '📍 Map Pin / Location (அமைவிடம்)', value: 'mapPin' },
          { title: '✨ Sparkles / Founder (நிறுவனர்)', value: 'sparkles' },
          { title: '🛡️ Shield / Faculty (ஆளணி)', value: 'shield' },
          { title: '🧭 Compass / Contacts (தொடர்பு)', value: 'compass' },
        ],
      },
      initialValue: 'fileText',
    }),
    defineField({
      name: 'rows',
      title: 'Key-Value Rows (விபர வரிகள்)',
      type: 'array',
      group: ['tamil', 'english'],
      description: 'Strictly NO Type 1C or 7.8 Acres items',
      of: [
        {
          type: 'object',
          name: 'registryRow',
          title: 'Registry Row',
          fields: [
            defineField({
              name: 'labelTa',
              title: 'Label (Tamil)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'labelEn',
              title: 'Label (English)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'valueTa',
              title: 'Value (Tamil)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'valueEn',
              title: 'Value (English)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              labelTa: 'labelTa',
              valueTa: 'valueTa',
            },
            prepare({ labelTa, valueTa }) {
              return {
                title: `${labelTa || 'Label'}: ${valueTa || 'Value'}`,
              };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      order: 'order',
      titleTa: 'titleTa',
      titleEn: 'titleEn',
      icon: 'icon',
    },
    prepare({ order, titleTa, titleEn, icon }) {
      return {
        title: `#${order || 1}: ${titleTa || titleEn || 'Registry Card'}`,
        subtitle: `${titleEn || ''} • Icon: ${icon || 'default'}`,
      };
    },
  },
});
