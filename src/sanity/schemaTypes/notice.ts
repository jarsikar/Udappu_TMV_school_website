import { defineField, defineType } from 'sanity';
import { bilingualRequiredError, requirePairedField } from './validationHelpers';
import { MultiPhotoUploadInput } from '../components/MultiPhotoUploadInput';

export const noticeType = defineType({
  name: 'notice',
  title: 'Notice Board (அறிவித்தல்கள்)',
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
      name: 'attachments',
      title: '📎 Attachments (கோப்புகள்)',
    },
  ],
  fields: [
    defineField({
      name: 'title_ta',
      title: 'Title (Tamil - தமிழ் தலைப்பு)',
      type: 'string',
      group: 'tamil',
      description: 'அறிவித்தலின் தமிழ் தலைப்பு (எ.கா: முதலாம் தவணைப் பரீட்சை அட்டவணை)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('title_en', 'English')),
    }),
    defineField({
      name: 'summary_ta',
      title: 'Short Description (Tamil - விபரம்)',
      type: 'text',
      rows: 3,
      group: 'tamil',
      description: 'அறிவித்தலின் முக்கிய விபரம் அல்லது சுருக்கம் (தமிழ்)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('summary_en', 'English')),
    }),
    defineField({
      name: 'category',
      title: 'Category (வகை)',
      type: 'string',
      group: ['tamil', 'english'],
      description: 'அறிவித்தலின் வகை (அவசர சுற்றறிக்கை, பரீட்சை, விடுமுறை, பொது)',
      options: {
        list: [
          { title: 'Urgent (அவசரம்)', value: 'Urgent' },
          { title: 'Exam (பரீட்சை)', value: 'Exam' },
          { title: 'Holiday (விடுமுறை)', value: 'Holiday' },
          { title: 'General (பொது)', value: 'General' },
        ],
        layout: 'radio',
      },
      initialValue: 'General',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Notice Date (திகதி)',
      type: 'date',
      group: ['tamil', 'english'],
      description: 'அறிவித்தல் வெளியிடப்படும் திகதி',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title_en',
      title: 'Title (English)',
      type: 'string',
      group: 'english',
      description: 'Notice title in English (e.g., First Term Examination Timetable)',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('title_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug (இணைப்பு முகவரி)',
      type: 'slug',
      group: 'english',
      description: 'ஆங்கில தலைப்பிலிருந்து தானாக உருவாக்கப்படும் இணைய முகவரி',
      options: {
        source: 'title_en',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'summary_en',
      title: 'Short Description (English)',
      type: 'text',
      rows: 3,
      group: 'english',
      description: 'Brief summary or details of the circular in English',
      validation: (Rule) =>
        Rule.required()
          .error(bilingualRequiredError)
          .custom(requirePairedField('summary_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'photos',
      title: 'Photos / Images (புகைப்படங்கள்)',
      type: 'array',
      group: 'attachments',
      description:
        'தேர்வு நேர அட்டவணைகள், சுற்றறிக்கைப் படங்கள் அல்லது அறிவித்தல் புகைப்படங்களை ஒரே தடவையில் தெரிவு செய்து பதிவேற்றலாம் / Upload multiple timetable images, circular snapshots, or notice photos at once.',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      components: {
        input: MultiPhotoUploadInput,
      },
    }),
    defineField({
      name: 'pdfAttachment',
      title: 'PDF Circular / Attachment (PDF ஆவணம்)',
      type: 'file',
      group: 'attachments',
      description: 'சுற்றறிக்கை அல்லது மாதிரி வினாத்தாள் PDF கோப்பு (இணைக்காவிடின் பதிவிறக்க பொத்தான் காட்டப்படாது)',
      options: { accept: '.pdf,image/*' },
    }),

    // ─── Hidden Legacy Fallback Fields (Prevents "Unknown fields found" warnings) ───
    defineField({
      name: 'image',
      title: 'Image (Legacy)',
      type: 'image',
      hidden: true,
    }),
    defineField({
      name: 'attachment',
      title: 'Attachment (Legacy)',
      type: 'image',
      hidden: true,
    }),
    defineField({
      name: 'images',
      title: 'Images (Legacy)',
      type: 'array',
      of: [{ type: 'image' }],
      hidden: true,
    }),
    defineField({
      name: 'attachments',
      title: 'Attachments (Legacy)',
      type: 'array',
      of: [{ type: 'image' }],
      hidden: true,
    }),
  ],
  preview: {
    select: {
      titleTa: 'title_ta',
      titleEn: 'title_en',
      category: 'category',
      date: 'date',
      media: 'photos.0',
      legacyImage: 'image',
      legacyAttachment: 'attachment',
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prepare({ titleTa, titleEn, category, date, media, legacyImage, legacyAttachment }: any) {
      const categoryLabels: Record<string, string> = {
        Urgent: '🚨 Urgent (அவசரம்)',
        Exam: '📝 Exam (பரீட்சை)',
        Holiday: '🏖️ Holiday (விடுமுறை)',
        General: '📢 General (பொது)',
      };
      const catLabel = (category && categoryLabels[category]) || category || 'General';
      const subtitle = [catLabel, date].filter(Boolean).join(' • ');
      return {
        title: titleTa || titleEn || 'புதிய அறிவித்தல் (Untitled Notice)',
        subtitle,
        media: media || legacyImage || legacyAttachment,
      };
    },
  },
});
