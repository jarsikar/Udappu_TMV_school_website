import { defineField, defineType } from 'sanity';
import { bilingualRequiredError, requirePairedField } from './validationHelpers';
import { MultiPhotoUploadInput } from '../components/MultiPhotoUploadInput';

export const eventType = defineType({
  name: 'event',
  title: 'Events & News (நிகழ்வுகள் & செய்திகள்)',
  type: 'document',
  groups: [
    {
      name: 'tamil',
      title: '📝 தமிழ் (Tamil)',
      default: true,
    },
    {
      name: 'english',
      title: '🌐 English',
    },
    {
      name: 'media',
      title: '📎 Photos & Media (படங்கள்)',
    },
  ],
  fields: [
    defineField({
      name: 'title_ta',
      title: 'Event Title (Tamil - தமிழ் தலைப்பு)',
      type: 'string',
      group: 'tamil',
      description: 'நிகழ்வின் தமிழ் தலைப்பு (எ.கா: வருடாந்த பரிசளிப்பு விழா)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('title_en', 'English')),
    }),
    defineField({
      name: 'location_ta',
      title: 'Location (Tamil - இடம்)',
      type: 'string',
      group: 'tamil',
      description: 'நடைபெறும் இடம் (எ.கா: பிரதான கலாசார மண்டபம்)',
      validation: (Rule) =>
        Rule.custom(requirePairedField('location_en', 'English')),
    }),
    defineField({
      name: 'article_ta',
      title: 'Event Description / Full Details (Tamil - நிகழ்வின் விபரம்)',
      type: 'text',
      rows: 8,
      group: 'tamil',
      description: 'நிகழ்வின் முழுமையான விபரங்கள் மற்றும் கட்டுரைக் குறிப்பு (தமிழ்)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('article_en', 'English')),
    }),
    defineField({
      name: 'title_en',
      title: 'Event Title (English)',
      type: 'string',
      group: 'english',
      description: 'Event title in English (e.g., Annual Prize Giving Day)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('title_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'location_en',
      title: 'Location (English)',
      type: 'string',
      group: 'english',
      description: 'Event location in English (e.g., Main College Auditorium)',
      validation: (Rule) =>
        Rule.custom(requirePairedField('location_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'article_en',
      title: 'Event Description / Full Details (English)',
      type: 'text',
      rows: 8,
      group: 'english',
      description: 'Full description, highlights, and report details of the event in English',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('article_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'eventDate',
      title: 'Event Date (நிகழ்வு திகதி)',
      type: 'date',
      group: ['tamil', 'english'],
      description: 'நிகழ்வு நடைபெறும் அல்லது நடைபெற்ற திகதி',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category (பிரிவு)',
      type: 'string',
      group: ['tamil', 'english'],
      description: 'நிகழ்வு எந்தப் பிரிவைச் சேர்ந்தது (கல்வி / விளையாட்டு / கலாசாரம்)',
      options: {
        list: [
          { title: 'Academics (கல்வி)', value: 'Academics' },
          { title: 'Sports (விளையாட்டு)', value: 'Sports' },
          { title: 'Co-Curricular (கலாசாரம்/இணைப்பாடம்)', value: 'Co-Curricular' },
        ],
      },
      initialValue: 'Academics',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'photos',
      title: 'Photos / Images (புகைப்படங்கள்)',
      type: 'array',
      group: 'media',
      description:
        'நீங்கள் விரும்பிய எண்ணிக்கையான புகைப்படங்களை ஒரே தடவையில் இங்கே தெரிவு செய்து பதிவேற்றலாம் (முதலாவது புகைப்படம் முகப்புப் படமாகக் காண்பிக்கப்படும்) / Select or drag-and-drop multiple photos at once (the first photo will be used as the main cover image).',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      components: {
        input: MultiPhotoUploadInput,
      },
    }),
    defineField({
      name: 'morePhotosUrl',
      title: 'More Photos Link (மேலதிக படங்களுக்கான இணைப்பு - Optional)',
      type: 'url',
      group: 'media',
      description: 'Paste the album/post link here so visitors can view all remaining photos and videos.',
    }),

    // ─── Hidden Legacy Fallback Fields (Prevents "Unknown fields found" warnings) ───
    defineField({
      name: 'image',
      title: 'Image (Legacy)',
      type: 'image',
      hidden: true,
    }),
    defineField({
      name: 'summary_ta',
      title: 'Summary Tamil (Legacy)',
      type: 'text',
      hidden: true,
    }),
    defineField({
      name: 'summary_en',
      title: 'Summary English (Legacy)',
      type: 'text',
      hidden: true,
    }),
    defineField({
      name: 'summaryTa',
      title: 'Summary Tamil (Legacy)',
      type: 'text',
      hidden: true,
    }),
    defineField({
      name: 'summaryEn',
      title: 'Summary English (Legacy)',
      type: 'text',
      hidden: true,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image (Legacy)',
      type: 'image',
      hidden: true,
    }),
    defineField({
      name: 'highlightPhotos',
      title: 'Highlight Photos (Legacy)',
      type: 'array',
      of: [{ type: 'image' }],
      hidden: true,
    }),
    defineField({
      name: 'galleryPhotos',
      title: 'Gallery Photos (Legacy)',
      type: 'array',
      of: [{ type: 'image' }],
      hidden: true,
    }),
    defineField({
      name: 'slug',
      title: 'Slug (Legacy)',
      type: 'slug',
      hidden: true,
    }),
  ],
  preview: {
    select: {
      titleTa: 'title_ta',
      titleEn: 'title_en',
      category: 'category',
      date: 'eventDate',
      media: 'photos.0',
      legacyImage: 'image',
      legacyCover: 'coverImage',
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prepare({ titleTa, titleEn, category, date, media, legacyImage, legacyCover }: any) {
      const subtitle = [category, date].filter(Boolean).join(' • ');
      return {
        title: titleTa || titleEn || 'புதிய நிகழ்வு (Untitled Event)',
        subtitle,
        media: media || legacyCover || legacyImage,
      };
    },
  },
});
