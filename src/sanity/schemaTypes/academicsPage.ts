import { defineField, defineType } from 'sanity';

export const academicsPageType = defineType({
  name: 'academicsPage',
  title: 'Academics & Campus Life (கல்வி மற்றும் இணைப்பாடவிதானம்)',
  type: 'document',
  fields: [
    defineField({
      name: 'coverImage',
      title: 'Academics Hero Cover Photo (பாடசாலை பிரதான கல்வி முகப்புப் படம்)',
      type: 'image',
      options: { hotspot: true },
      description:
        'Academics பக்கத்தின் தலைப்பில் தோன்றும் உண்மையான பாடசாலை புகைப்படம் (மாணவர்கள் / வகுப்பறை / ஆய்வுகூடம்)',
    }),
    defineField({
      name: 'heroTitleTa',
      title: 'Hero Title (Tamil - பிரதான தலைப்பு)',
      type: 'string',
      description: 'எ.கா. கல்விப் பிரிவுகள் & வளாக வசதிகள்',
    }),
    defineField({
      name: 'heroTitleEn',
      title: 'Hero Title (English)',
      type: 'string',
      description: 'e.g., Academic Streams & Campus Facilities',
    }),
    defineField({
      name: 'heroSubtitleTa',
      title: 'Hero Subtitle (Tamil - உப தலைப்பு)',
      type: 'text',
      rows: 2,
      description: 'எ.கா. ஆரம்பப் பிரிவு முதல் க.பொ.த. உயர்தரப் பிரிவுகள் வரையான உயர்தரக் கல்விச் சூழல்.',
    }),
    defineField({
      name: 'heroSubtitleEn',
      title: 'Hero Subtitle (English)',
      type: 'text',
      rows: 2,
      description: 'e.g., Comprehensive collegiate curriculum from Primary through Advanced Level.',
    }),
  ],
  preview: {
    select: {
      title: 'heroTitleTa',
      subtitle: 'heroTitleEn',
      media: 'coverImage',
    },
    prepare({ title, subtitle, media }: { title?: string; subtitle?: string; media?: any }) {
      return {
        title: title || 'Academics & Campus Life (கல்வி மற்றும் இணைப்பாடவிதானம்)',
        subtitle: subtitle || 'Hero Cover Photo & Page Titles',
        media,
      };
    },
  },
});
