import { defineField, defineType } from 'sanity';
import { MultiPhotoUploadInput } from '../components/MultiPhotoUploadInput';

export const schoolFacilityType = defineType({
  name: 'schoolFacility',
  title: 'School Facility / வளாக வசதி',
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
      title: 'Facility Name (Tamil - வசதியின் பெயர்)',
      type: 'string',
      group: 'tamil',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagTa',
      title: 'Badge Tag (Tamil - வகை)',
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
      name: 'featuresTa',
      title: 'Key Features (Tamil - சிறப்பம்சங்கள்)',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'tamil',
    }),
    defineField({
      name: 'nameEn',
      title: 'Facility Name (English)',
      type: 'string',
      group: 'english',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagEn',
      title: 'Badge Tag (English)',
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
      name: 'featuresEn',
      title: 'Key Features (English)',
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
        'பல புகைப்படங்களை ஒரே தடவையில் பதிவேற்றலாம் (முதலாவது புகைப்படம் முகப்புப் படமாகக் காண்பிக்கப்படும்) / Select or drag-and-drop multiple photos at once.',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      components: {
        input: MultiPhotoUploadInput,
      },
    }),
    defineField({
      name: 'image',
      title: 'Single Facility Photo (வசதியின் படம் - விரும்பினால்)',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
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
      tagTa: 'tagTa',
      tagEn: 'tagEn',
      media: 'image',
      photoMedia: 'photos.0.asset',
      order: 'order',
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prepare({ title, titleEn, tagTa, tagEn, media, photoMedia, order }: any) {
      return {
        title: `${order ? order + '. ' : ''}${title || titleEn || 'Facility'}`,
        subtitle: tagTa ? `${tagTa} (${tagEn || ''})` : tagEn || '',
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
