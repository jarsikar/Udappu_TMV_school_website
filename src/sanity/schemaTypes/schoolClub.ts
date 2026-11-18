import { defineField, defineType } from 'sanity';
import { MultiPhotoUploadInput } from '../components/MultiPhotoUploadInput';

export const schoolClubType = defineType({
  name: 'schoolClub',
  title: 'Club & Society / மன்றம்',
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
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'nameTa',
      title: 'Club Name (Tamil - மன்றத்தின் பெயர்)',
      type: 'string',
      group: 'tamil',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categoryTa',
      title: 'Category (Tamil - பிரிவு)',
      type: 'string',
      group: 'tamil',
    }),
    defineField({
      name: 'descriptionTa',
      title: 'Description (Tamil - விபரம்)',
      type: 'text',
      rows: 4,
      group: 'tamil',
    }),
    defineField({
      name: 'activitiesTa',
      title: 'Key Activities (Tamil - முக்கிய நடவடிக்கைகள்)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'tamil',
    }),
    defineField({
      name: 'nameEn',
      title: 'Club Name (English)',
      type: 'string',
      group: 'english',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categoryEn',
      title: 'Category (English)',
      type: 'string',
      group: 'english',
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Description (English)',
      type: 'text',
      rows: 4,
      group: 'english',
    }),
    defineField({
      name: 'activitiesEn',
      title: 'Key Activities (English)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'english',
    }),
    defineField({
      name: 'teacherInCharge',
      title: 'Teacher-in-Charge / Advisor (பொறுப்பாசிரியர் - விரும்பினால்)',
      type: 'string',
      group: ['tamil', 'english'],
    }),
    defineField({
      name: 'photos',
      title: 'Photos / Images (புகைப்படங்கள்)',
      type: 'array',
      group: 'media',
      description:
        'பல புகைப்படங்களை ஒரே தடவையில் பதிவேற்றலாம் (முதலாவது புகைப்படம் முகப்புப் படமாகக் காண்பிக்கப்படும்) / Select or drag-and-drop multiple photos at once.',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      components: {
        input: MultiPhotoUploadInput,
      },
    }),
    defineField({
      name: 'image',
      title: 'Single Club Photo (Legacy)',
      type: 'image',
      hidden: true,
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
      title: 'nameTa',
      titleEn: 'nameEn',
      categoryTa: 'categoryTa',
      categoryEn: 'categoryEn',
      media: 'photos.0',
      legacyImage: 'image',
      order: 'order',
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prepare({ title, titleEn, categoryTa, categoryEn, media, legacyImage, order }: any) {
      return {
        title: `${order ? order + '. ' : ''}${title || titleEn || 'Club'}`,
        subtitle: categoryTa ? `${categoryTa} (${categoryEn || ''})` : categoryEn || '',
        media: media || legacyImage,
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
