import { defineField, defineType } from 'sanity';

export const contactInfoType = defineType({
  name: 'contactInfo',
  title: 'Contact & Office Info (தொடர்பு & அலுவலகம்)',
  type: 'document',
  groups: [
    { name: 'general', title: 'பொதுத் தொடர்புகள் (General)', default: true },
    { name: 'office_hours', title: 'அலுவலக நேரங்கள் (Office Hours)' },
    { name: 'social', title: 'சமூக வலைத்தளங்கள் (Social)' },
  ],
  fields: [
    defineField({
      name: 'schoolNameTa',
      title: 'School Name (Tamil - பாடசாலை பெயர்)',
      type: 'string',
      group: 'general',
      initialValue: 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்',
    }),
    defineField({
      name: 'schoolNameEn',
      title: 'School Name (English)',
      type: 'string',
      group: 'general',
      initialValue: 'P/Udappu Tamil Maha Vidyalayam',
    }),
    defineField({
      name: 'addressTa',
      title: 'Postal Address (Tamil - அஞ்சல் முகவரி)',
      type: 'string',
      group: 'general',
      initialValue: 'உடப்பு-03, சிலாபம், புத்தளம் மாவட்டம், வடமேல் மாகாணம்',
    }),
    defineField({
      name: 'addressEn',
      title: 'Postal Address (English)',
      type: 'string',
      group: 'general',
      initialValue: 'Udappu-03, Chilaw, Puttalam District, North Western Province, Sri Lanka',
    }),
    defineField({
      name: 'phone',
      title: 'Telephone (தொலைபேசி இலக்கம்)',
      type: 'string',
      group: 'general',
      initialValue: '032-2258658',
    }),
    defineField({
      name: 'email',
      title: 'Official Email (மின்னஞ்சல்)',
      type: 'string',
      group: 'general',
      initialValue: 'udapputmv@gmail.com',
    }),
    defineField({
      name: 'censusNo',
      title: 'Census No (கணக்கெடுப்பு இலக்கம்)',
      type: 'string',
      group: 'general',
      initialValue: '18136',
    }),
    defineField({
      name: 'schoolId',
      title: 'School ID (பாடசாலை இலக்கம்)',
      type: 'string',
      group: 'general',
      initialValue: '85323',
    }),
    defineField({
      name: 'foundedYear',
      title: 'Founded Year (ஸ்தாபிக்கப்பட்ட ஆண்டு)',
      type: 'number',
      group: 'general',
      initialValue: 1903,
    }),
    defineField({
      name: 'urgentTickerTa',
      title: 'Urgent Ticker Notice (Tamil - அவசர ஓடும் செய்தி)',
      type: 'string',
      group: 'general',
      initialValue: '2026 ஆம் கல்வியாண்டுக்கான தரம் 1 மாணவர் சேர்க்கை ஆரம்பமாகியுள்ளது!',
    }),
    defineField({
      name: 'urgentTickerEn',
      title: 'Urgent Ticker Notice (English)',
      type: 'string',
      group: 'general',
      initialValue: 'Grade 1 Student Admissions for the 2026 Academic Year are Now Open!',
    }),
    defineField({
      name: 'officeHoursRows',
      title: 'Administrative Office Hours (அலுவலக வேலை நேரங்கள்)',
      type: 'array',
      group: 'office_hours',
      description: 'தொடர்பு பக்கத்தில் தோன்றும் அலுவலக நேர அட்டவணை வரிசைகள்',
      of: [
        {
          type: 'object',
          name: 'officeHoursRow',
          title: 'Office Hours Row',
          fields: [
            defineField({
              name: 'dayTa',
              title: 'Day / Days Label (Tamil)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'dayEn',
              title: 'Day / Days Label (English)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'hoursTa',
              title: 'Working Hours (Tamil)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'hoursEn',
              title: 'Working Hours (English)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'isClosed',
              title: 'Closed / Holiday (விடுமுறை நாள்)',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {
            select: {
              dayEn: 'dayEn',
              dayTa: 'dayTa',
              hoursEn: 'hoursEn',
              isClosed: 'isClosed',
            },
            prepare({ dayEn, dayTa, hoursEn, isClosed }) {
              return {
                title: `${dayTa || dayEn}: ${hoursEn}`,
                subtitle: isClosed ? 'Closed' : 'Open',
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: 'socialFacebook',
      title: 'Facebook Page URL',
      type: 'string',
      group: 'social',
      initialValue: 'https://facebook.com/udapputmv',
    }),
    defineField({
      name: 'socialYoutube',
      title: 'YouTube Channel URL',
      type: 'string',
      group: 'social',
      initialValue: 'https://youtube.com',
    }),
    defineField({
      name: 'socialWhatsapp',
      title: 'WhatsApp Contact Number / Link',
      type: 'string',
      group: 'social',
      initialValue: '032-2258658',
    }),
  ],
  preview: {
    select: {
      phone: 'phone',
      email: 'email',
    },
    prepare({ phone, email }) {
      return {
        title: 'School Contact & Office Hours',
        subtitle: `${phone || ''} • ${email || ''}`,
      };
    },
  },
});
