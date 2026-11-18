import { defineField, defineType } from 'sanity';
import { MultiPhotoUploadInput } from '../components/MultiPhotoUploadInput';

export const academicDivisionType = defineType({
  name: 'academicDivision',
  title: 'Academic Division / கல்விப் பிரிவு',
  type: 'document',
  groups: [
    { name: 'tamil', title: 'தமிழ் (Tamil)', default: true },
    { name: 'english', title: 'English' },
    { name: 'media', title: 'புகைப்படங்கள் (Photos & Media)' },
  ],
  fields: [
    defineField({
      name: 'order',
      title: 'Display Order (வரிசை — 1 = முதல்)',
      type: 'number',
      group: ['tamil', 'english'],
      description: '1 = shown first. Use 1, 2, 3, 4 for Primary → Junior → O/L → A/L',
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'titleTa',
      title: 'Division Name (Tamil - பிரிவின் பெயர்)',
      type: 'string',
      group: 'tamil',
      description: 'எ.கா. ஆரம்பப் பிரிவு / சாதாரண தரப் பிரிவு (O/L)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gradeBadgeTa',
      title: 'Grades Badge (Tamil - தரங்கள்)',
      type: 'string',
      group: 'tamil',
      description: 'எ.கா. தரம் 1 முதல் தரம் 5 வரை / தரம் 10 மற்றும் தரம் 11',
    }),
    defineField({
      name: 'descriptionTa',
      title: 'Description (Tamil - விபரம்)',
      type: 'text',
      rows: 4,
      group: 'tamil',
    }),
    defineField({
      name: 'subjectsTa',
      title: 'Key Subjects / Streams (Tamil - முக்கிய பாடங்கள்)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'tamil',
    }),
    defineField({
      name: 'titleEn',
      title: 'Division Name (English)',
      type: 'string',
      group: 'english',
      description: 'e.g., Primary Section / Senior Secondary (G.C.E. O/L)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gradeBadgeEn',
      title: 'Grades Badge (English)',
      type: 'string',
      group: 'english',
      description: 'e.g., Grades 1 to 5 / Grades 10 & 11',
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Description (English)',
      type: 'text',
      rows: 4,
      group: 'english',
    }),
    defineField({
      name: 'subjectsEn',
      title: 'Key Subjects / Streams (English)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'english',
    }),
    defineField({
      name: 'photos',
      title: 'Photos (புகைப்படங்கள்)',
      type: 'array',
      group: 'media',
      description:
        'பல புகைப்படங்களை ஒரே தடவையில் பதிவேற்றலாம் (முதலாவது புகைப்படம் முகப்புப் படமாகக் காண்பிக்கப்படும்) / Select or drag-and-drop multiple photos at once (the first photo is used as cover).',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      components: {
        input: MultiPhotoUploadInput,
      },
    }),
    defineField({
      name: 'image',
      title: 'Single Division Photo (பிரிவின் படம் - விரும்பினால்)',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'morePhotosUrl',
      title: 'More Photos Link (மேலதிக படங்களுக்கான இணைப்பு - Optional)',
      type: 'url',
      group: 'media',
      description: 'Paste external Google Photos, album, or drive link here.',
    }),
  ],
  preview: {
    select: {
      title: 'titleTa',
      titleEn: 'titleEn',
      subtitle: 'gradeBadgeEn',
      subtitleTa: 'gradeBadgeTa',
      media: 'image',
      photoMedia: 'photos.0.asset',
      order: 'order',
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prepare({ title, titleEn, subtitle, subtitleTa, media, photoMedia, order }: any) {
      return {
        title: `${order ? order + '. ' : ''}${title || titleEn || 'Academic Division'}`,
        subtitle: subtitle || subtitleTa || '',
        media: media || photoMedia,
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
