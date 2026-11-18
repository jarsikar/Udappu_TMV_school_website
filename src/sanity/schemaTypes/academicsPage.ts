import { defineField, defineType } from 'sanity';
import { MultiPhotoUploadInput } from '../components/MultiPhotoUploadInput';

export const academicsPageType = defineType({
  name: 'academicsPage',
  title: 'Academics & Campus Life (கல்வி மற்றும் இணைப்பாடவிதானம்)',
  type: 'document',
  groups: [
    { name: 'tamil', title: 'தமிழ் (Tamil)', default: true },
    { name: 'english', title: 'English' },
    { name: 'media', title: 'முகப்புப் படங்கள் (Hero Photos)' },
  ],
  fields: [
    defineField({
      name: 'heroTitleTa',
      title: 'Hero Title (Tamil - பிரதான தலைப்பு)',
      type: 'string',
      group: 'tamil',
      description: 'எ.கா. கல்விப் பிரிவுகள் & வளாக வசதிகள்',
    }),
    defineField({
      name: 'heroSubtitleTa',
      title: 'Hero Subtitle (Tamil - உப தலைப்பு)',
      type: 'text',
      rows: 3,
      group: 'tamil',
      description: 'எ.கா. ஆரம்பப் பிரிவு முதல் க.பொ.த. உயர்தரப் பிரிவுகள் வரையான உயர்தரக் கல்விச் சூழல்.',
    }),
    defineField({
      name: 'heroTitleEn',
      title: 'Hero Title (English)',
      type: 'string',
      group: 'english',
      description: 'e.g., Academic Streams & Campus Facilities',
    }),
    defineField({
      name: 'heroSubtitleEn',
      title: 'Hero Subtitle (English)',
      type: 'text',
      rows: 3,
      group: 'english',
      description: 'e.g., Comprehensive collegiate curriculum from Primary through Advanced Level.',
    }),
    defineField({
      name: 'photos',
      title: 'Hero Photos & Slides (முகப்புப் படங்கள்)',
      type: 'array',
      group: 'media',
      description:
        'Academics பக்கத்தின் தலைப்பில் தோன்றும் பல புகைப்படங்களை ஒரே தடவையில் இங்கே பதிவேற்றலாம் (முதலாவது படம் பிரதான முகப்புப் படமாக அமையும்) / Select or drag-and-drop multiple hero photos at once.',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      components: {
        input: MultiPhotoUploadInput,
      },
    }),
    defineField({
      name: 'coverImage',
      title: 'Single Hero Cover Photo (பாடசாலை பிரதான கல்வி முகப்புப் படம்)',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      description:
        'Academics பக்கத்தின் தலைப்பில் தோன்றும் உண்மையான பாடசாலை புகைப்படம் (மாணவர்கள் / வகுப்பறை / ஆய்வுகூடம்)',
    }),
    defineField({
      name: 'morePhotosUrl',
      title: 'More Photos Link (மேலதிக படங்களுக்கான இணைப்பு - Optional)',
      type: 'url',
      group: 'media',
      description: 'Paste external album/post link here.',
    }),
  ],
  preview: {
    select: {
      title: 'heroTitleTa',
      titleEn: 'heroTitleEn',
      subtitle: 'heroSubtitleTa',
      subtitleEn: 'heroSubtitleEn',
      media: 'coverImage',
      photoMedia: 'photos.0.asset',
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prepare({ title, titleEn, subtitle, subtitleEn, media, photoMedia }: any) {
      return {
        title: title || titleEn || 'Academics & Campus Life (கல்விப்பிரிவு)',
        subtitle: subtitle || subtitleEn || 'Hero Cover Photo & Page Titles',
        media: media || photoMedia,
      };
    },
  },
});
