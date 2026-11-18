import { defineField, defineType } from 'sanity';

export const mottoPillarType = defineType({
  name: 'mottoPillar',
  title: 'Guiding Pillar of Character (வழிகாட்டும் தூண்)',
  type: 'document',
  groups: [
    { name: 'tamil', title: 'தமிழ் (Tamil)', default: true },
    { name: 'english', title: 'English' },
  ],
  fields: [
    defineField({
      name: 'order',
      title: 'Display Order / Number (எண் வரிசை)',
      type: 'string',
      group: ['tamil', 'english'],
      description: 'எ.கா: 01, 02, 03',
      initialValue: '01',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleTa',
      title: 'Pillar Title (Tamil)',
      type: 'string',
      group: 'tamil',
      description: 'எ.கா: ஓது (Learn), உணர் (Realize), ஒழுகு (Practice)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleEn',
      title: 'Pillar Title (English)',
      type: 'string',
      group: 'english',
      description: 'e.g., Learn (Othu), Realize (Unar), Practice (Ozhugu)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descriptionTa',
      title: 'Description (Tamil)',
      type: 'text',
      rows: 3,
      group: 'tamil',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Description (English)',
      type: 'text',
      rows: 3,
      group: 'english',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon (சின்னம்)',
      type: 'string',
      group: ['tamil', 'english'],
      options: {
        list: [
          { title: '📖 Book / Wisdom (ஓது / அறிவு)', value: 'bookOpen' },
          { title: '👁️ Eye / Perception (உணர் / புரிதல்)', value: 'eye' },
          { title: '🎯 Target / Action (ஒழுகு / ஒழுக்கம்)', value: 'target' },
          { title: '✨ Sparkles / Excellence (சிறப்பு)', value: 'sparkles' },
          { title: '🎖️ Award / Honor (விருது)', value: 'award' },
          { title: '❤️ Heart / Integrity (மனிதநேயம்)', value: 'heart' },
        ],
      },
      initialValue: 'bookOpen',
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
        title: `${order || '01'} — ${titleTa || titleEn || 'Pillar'}`,
        subtitle: `${titleEn || ''} • Icon: ${icon || 'default'}`,
      };
    },
  },
});
