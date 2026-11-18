import { defineField, defineType } from 'sanity';
import { bilingualRequiredError, requirePairedField } from './validationHelpers';
import { MultiPhotoUploadInput } from '../components/MultiPhotoUploadInput';

export const achievementType = defineType({
  name: 'achievement',
  title: 'Achievements (சாதனைகள்)',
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
      title: '📎 Photos & Media (புகைப்படங்கள்)',
    },
  ],
  fields: [
    defineField({
      name: 'titleTa',
      title: 'Achievement Title (Tamil - தலைப்பு)',
      type: 'string',
      group: 'tamil',
      description: 'சாதனையின் தமிழ் தலைப்பு (எ.கா: அகில இலங்கை தமிழ் மொழி தின போட்டியில் முதலாம் இடம்)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('titleEn', 'English')),
    }),
    defineField({
      name: 'descriptionTa',
      title: 'Short Description (Tamil - சுருக்கமான விபரம்)',
      type: 'text',
      rows: 4,
      group: 'tamil',
      description: 'சாதனை பற்றிய சுருக்கமான விபரம் (மாணவர்/அணி பெயர், போட்டி விபரம் மற்றும் பெற்ற விருது)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('descriptionEn', 'English')),
    }),
    defineField({
      name: 'titleEn',
      title: 'Achievement Title (English)',
      type: 'string',
      group: 'english',
      description: 'Achievement title in English (e.g., 1st Place at All-Island Tamil Language Day Competitions)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('titleTa', 'தமிழ்')),
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Short Description (English)',
      type: 'text',
      rows: 4,
      group: 'english',
      description: 'Brief description of the achievement, student or team details, and award highlights in English',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('descriptionTa', 'தமிழ்')),
    }),
    // ─── Achievement Type / Category ────────────────────────────────────────
    defineField({
      name: 'category',
      title: 'Achievement Type (சாதனை வகை)',
      type: 'string',
      group: ['tamil', 'english'],
      description:
        'சாதனையின் வகையைத் தெரிவு செய்யவும் — கல்வி, விளையாட்டு, கலை அல்லது இணைப்பாடம் / Select the achievement category.',
      options: {
        list: [
          { title: 'Academic (கல்விப் பிரிவு)', value: 'academic' },
          { title: 'Sports (விளையாட்டுத்துறை)', value: 'sports' },
          { title: 'Arts & Cultural (கலை மற்றும் கலாச்சாரம்)', value: 'cultural' },
          {
            title: 'Co-Curricular / Competitions (இணைப்பாடவிதான போட்டிகள்)',
            value: 'cocurricular',
          },
        ],
        layout: 'radio',
        direction: 'vertical',
      },
      validation: (Rule) => Rule.required().error('சாதனை வகையைத் தெரிவு செய்வது கட்டாயமாகும். Please select a category.'),
    }),
    defineField({
      name: 'date',
      title: 'Achievement Date (திகதி)',
      type: 'date',
      group: ['tamil', 'english'],
      description: 'சாதனை நிகழ்த்தப்பட்ட அல்லது விருது வழங்கப்பட்ட திகதி',
      initialValue: () => new Date().toISOString().split('T')[0],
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
      title: 'More Photos Link (மேலதிக புகைப்படங்களுக்கான இணைப்பு - Optional)',
      type: 'url',
      group: 'media',
      description: 'Paste external Google Photos, album, or post link here so visitors can view all remaining photos and videos.',
    }),

    // ─── Hidden Legacy Fallback Fields (Prevents "Unknown fields found" warnings) ───
    defineField({ name: 'coverImage', type: 'image', hidden: true }),
    defineField({ name: 'highlightPhotos', type: 'array', of: [{ type: 'image' }], hidden: true }),
    defineField({ name: 'photo', type: 'image', hidden: true }),
    defineField({ name: 'mainImage', type: 'image', hidden: true }),
    defineField({ name: 'image', type: 'image', hidden: true }),
    defineField({ name: 'images', type: 'array', of: [{ type: 'image' }], hidden: true }),
    defineField({ name: 'gallery', type: 'array', of: [{ type: 'image' }], hidden: true }),
    defineField({ name: 'galleryPhotos', type: 'array', of: [{ type: 'image' }], hidden: true }),
    defineField({ name: 'slug', type: 'slug', hidden: true }),
    defineField({ name: 'studentNameTa', type: 'string', hidden: true }),
    defineField({ name: 'studentNameEn', type: 'string', hidden: true }),
    defineField({ name: 'competitionTa', type: 'string', hidden: true }),
    defineField({ name: 'competitionEn', type: 'string', hidden: true }),
    defineField({ name: 'awardTa', type: 'string', hidden: true }),
    defineField({ name: 'awardEn', type: 'string', hidden: true }),
    defineField({ name: 'grade', type: 'string', hidden: true }),
    defineField({ name: 'level', type: 'string', hidden: true }),
    defineField({ name: 'studentOrTeam_ta', type: 'string', hidden: true }),
    defineField({ name: 'studentOrTeam_en', type: 'string', hidden: true }),
    defineField({ name: 'competition_ta', type: 'string', hidden: true }),
    defineField({ name: 'competition_en', type: 'string', hidden: true }),
    defineField({ name: 'awardWon_ta', type: 'string', hidden: true }),
    defineField({ name: 'awardWon_en', type: 'string', hidden: true }),
    defineField({ name: 'year', type: 'number', hidden: true }),
  ],
  preview: {
    select: {
      titleTa: 'titleTa',
      titleEn: 'titleEn',
      category: 'category',
      date: 'date',
      media: 'photos.0',
      legacyImage: 'image',
      legacyPhoto: 'photo',
      legacyCover: 'coverImage',
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prepare({ titleTa, titleEn, category, date, media, legacyImage, legacyPhoto, legacyCover }: any) {
      const categoryLabels: Record<string, string> = {
        academic: 'Academic (கல்விப் பிரிவு)',
        sports: 'Sports (விளையாட்டுத்துறை)',
        cultural: 'Arts & Cultural (கலை மற்றும் கலாச்சாரம்)',
        cocurricular: 'Co-Curricular / Competitions (இணைப்பாடவிதான போட்டிகள்)',
        Academics: 'Academic (கல்விப் பிரிவு)',
        Sports: 'Sports (விளையாட்டுத்துறை)',
        'Co-Curricular': 'Co-Curricular (இணைப்பாடவிதான போட்டிகள்)',
      };

      const categoryTitle =
        (category && categoryLabels[category]) || category || 'Achievement (சாதனை)';
      const subtitle = [categoryTitle, date].filter(Boolean).join(' • ');

      return {
        title: titleTa || titleEn || 'புதிய சாதனை (Untitled Achievement)',
        subtitle,
        media: media || legacyImage || legacyPhoto || legacyCover,
      };
    },
  },
});
