import { defineField, defineType } from 'sanity';

export const statCardType = defineType({
  name: 'statCard',
  title: 'Statistics & Highlight Card (முக்கிய விபரம்)',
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
      description: '1 = first card, 2 = second, etc.',
      initialValue: 1,
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'value',
      title: 'Value / Number (எண் / பெறுமானம்)',
      type: 'string',
      group: ['tamil', 'english'],
      description: 'எ.கா: 123+, 451+, 37, 22',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'labelTa',
      title: 'Label (Tamil - தலைப்பு)',
      type: 'string',
      group: 'tamil',
      description: 'எ.கா: கல்விப் பாரம்பரியம் / வகுப்பறைகள்',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'labelEn',
      title: 'Label (English)',
      type: 'string',
      group: 'english',
      description: 'e.g., Years of Excellence / Active Classes',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtextTa',
      title: 'Subtext (Tamil - உப குறிப்பு)',
      type: 'string',
      group: 'tamil',
      description: 'எ.கா: 1903 முதல் தொடரும் நற்பணி',
    }),
    defineField({
      name: 'subtextEn',
      title: 'Subtext (English)',
      type: 'string',
      group: 'english',
      description: 'e.g., Since 1903 Foundation',
    }),
    defineField({
      name: 'icon',
      title: 'Card Icon (சின்னம்)',
      type: 'string',
      group: ['tamil', 'english'],
      options: {
        list: [
          { title: '📅 Calendar / History (ஆண்டு / வரலாறு)', value: 'calendar' },
          { title: '👥 Users / Students (மாணவர்கள்)', value: 'users' },
          { title: '🎓 Graduation Cap / Faculty (ஆசிரியர்கள்)', value: 'graduationCap' },
          { title: '🏆 Trophy / Excellence (வெற்றி / உயர்கல்வி)', value: 'trophy' },
          { title: '🎖️ Award / Honors (விருதுகள்)', value: 'award' },
          { title: '📖 Book / Curriculum (பாடவிதானம்)', value: 'bookOpen' },
          { title: '🏛️ Building / Campus (வளாகம்)', value: 'building' },
          { title: '✨ Sparkles / Star (சிறப்பு)', value: 'sparkles' },
        ],
      },
      initialValue: 'calendar',
    }),
  ],
  preview: {
    select: {
      order: 'order',
      title: 'value',
      labelTa: 'labelTa',
      labelEn: 'labelEn',
      icon: 'icon',
    },
    prepare({ order, title, labelTa, labelEn, icon }) {
      return {
        title: `#${order || 1}: ${title || ''} — ${labelTa || labelEn || 'Stat Card'}`,
        subtitle: `${labelEn || ''} • Icon: ${icon || 'default'}`,
      };
    },
  },
});
