import { defineField, defineType } from 'sanity';

export const schoolAnthemType = defineType({
  name: 'schoolAnthem',
  title: 'School Anthem (கல்லூரி கீதம்)',
  type: 'document',
  groups: [
    { name: 'tamil', title: 'தமிழ் (Tamil)', default: true },
    { name: 'english', title: 'English' },
  ],
  fields: [
    defineField({
      name: 'anthemTitleTa',
      title: 'Anthem Title (Tamil - கீதத் தலைப்பு)',
      type: 'string',
      group: 'tamil',
      initialValue: 'பாடசாலைக் கல்லூரி கீதம்',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'anthemTitleEn',
      title: 'Anthem Title (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Official College Anthem',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'anthemSubtitleTa',
      title: 'Anthem Subtitle (Tamil)',
      type: 'string',
      group: 'tamil',
      initialValue: '1903 முதல் ஒலிக்கும் பெருமைமிகு பாடசாலை கீதம்',
    }),
    defineField({
      name: 'anthemSubtitleEn',
      title: 'Anthem Subtitle (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Resonating with pride and scholastic reverence since 1903',
    }),
    defineField({
      name: 'anthemAuthorTa',
      title: 'Lyricist / Credit (Tamil)',
      type: 'string',
      group: 'tamil',
      initialValue: 'இயற்றியவர்: நல்லை நகர் ஆறுமுக நாவலர் மரபு / பாடசாலை கீதக் குழு',
    }),
    defineField({
      name: 'anthemAuthorEn',
      title: 'Lyricist / Credit (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Composed by: Udappu TMV Anthem Committee & Heritage Scholars',
    }),
    defineField({
      name: 'lyricsTa',
      title: 'College Anthem Full Tamil Lyrics (கல்லூரி கீத வரிகள்)',
      type: 'text',
      rows: 16,
      group: 'tamil',
      description: 'பாடசாலை கீதத்தின் முழுமையான தமிழ் வரிகள்',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'lyricsEn',
      title: 'Anthem Poetic Translation / Essence (English)',
      type: 'text',
      rows: 16,
      group: 'english',
      description: 'English poetic rendering and philosophical essence of the anthem',
    }),
    defineField({
      name: 'summaryTa',
      title: 'Anthem Moral Summary (Tamil - கீத விளக்கம்)',
      type: 'text',
      rows: 3,
      group: 'tamil',
      initialValue:
        'எமது கல்லூரி கீதம் இறையருள், கிராமிய பெருமை, குரு வணக்கம், மற்றும் நற்பண்புகளுடன் கூடிய கல்வி மேன்மையை பறைசாற்றுகின்றது.',
    }),
    defineField({
      name: 'summaryEn',
      title: 'Anthem Moral Summary (English)',
      type: 'text',
      rows: 3,
      group: 'english',
      initialValue:
        'Our college anthem encapsulates divine grace, village heritage, reverence for teachers, and the quest for noble character through education.',
    }),
  ],
  preview: {
    select: {
      titleTa: 'anthemTitleTa',
      titleEn: 'anthemTitleEn',
    },
    prepare({ titleTa, titleEn }) {
      return {
        title: titleTa || titleEn || 'School Anthem',
        subtitle: titleEn || 'கல்லூரி கீதம்',
      };
    },
  },
});
