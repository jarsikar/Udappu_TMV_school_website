import { defineField, defineType } from 'sanity';
import { requirePairedField } from './validationHelpers';

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'School Settings & Stats (பாடசாலை விபரங்கள்)',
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
      name: 'contacts_stats',
      title: '📞 Contacts & Stats (தொடர்புகள் & விபரம்)',
    },
    {
      name: 'principal',
      title: '🎓 Principal (அதிபர் பகுதி)',
    },
  ],
  fields: [
    // Tamil Group
    defineField({
      name: 'schoolName_ta',
      title: 'School Name (Tamil - பாடசாலை பெயர்)',
      type: 'string',
      group: 'tamil',
      description: 'பாடசாலையின் உத்தியோகபூர்வ தமிழ் பெயர்',
      validation: (Rule) =>
        Rule.custom(requirePairedField('schoolName_en', 'English')),
    }),
    defineField({
      name: 'motto_ta',
      title: 'School Motto (Tamil - மகுடவாக்கியம்)',
      type: 'string',
      group: 'tamil',
      description: 'பாடசாலையின் தமிழ் நன்மொழி / தாரக மந்திரம்',
      validation: (Rule) =>
        Rule.custom(requirePairedField('motto_en', 'English')),
    }),
    defineField({
      name: 'address_ta',
      title: 'Postal Address (Tamil - அஞ்சல் முகவரி)',
      type: 'string',
      group: 'tamil',
      description: 'அடிக்குறிப்பு மற்றும் தொடர்பு பக்கத்தில் தோன்றும் தமிழ் முகவரி',
      validation: (Rule) =>
        Rule.custom(requirePairedField('address_en', 'English')),
    }),
    defineField({
      name: 'urgentTicker_ta',
      title: 'Urgent Ticker Notice (Tamil - அவசர அறிவித்தல்)',
      type: 'string',
      group: 'tamil',
      description: 'இணையத்தளத்தின் மேற்பகுதியில் ஓடும் அவசர முக்கிய செய்தி (தமிழ்)',
      validation: (Rule) =>
        Rule.custom(requirePairedField('urgentTicker_en', 'English')),
    }),

    // English Group
    defineField({
      name: 'schoolName_en',
      title: 'School Name (English)',
      type: 'string',
      group: 'english',
      description: 'Official School Name in English',
      validation: (Rule) =>
        Rule.custom(requirePairedField('schoolName_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'motto_en',
      title: 'School Motto (English)',
      type: 'string',
      group: 'english',
      description: 'School Motto in English',
      validation: (Rule) =>
        Rule.custom(requirePairedField('motto_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'address_en',
      title: 'Postal Address (English)',
      type: 'string',
      group: 'english',
      description: 'Postal Address in English for footer and contact page',
      validation: (Rule) =>
        Rule.custom(requirePairedField('address_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'urgentTicker_en',
      title: 'Urgent Ticker Notice (English)',
      type: 'string',
      group: 'english',
      description: 'Top emergency banner ticker text in English',
      validation: (Rule) =>
        Rule.custom(requirePairedField('urgentTicker_ta', 'தமிழ்')),
    }),

    // Contacts & Stats Group
    defineField({
      name: 'phone',
      title: 'Contact Phone Number (தொலைபேசி)',
      type: 'string',
      group: 'contacts_stats',
      description: 'பாடசாலை பிரதான அலுவலக தொலைபேசி இலக்கம்',
    }),
    defineField({
      name: 'email',
      title: 'Official Email Address (மின்னஞ்சல்)',
      type: 'string',
      group: 'contacts_stats',
      description: 'பாடசாலையின் உத்தியோகபூர்வ பொது மின்னஞ்சல்',
    }),
    defineField({
      name: 'foundedYear',
      title: 'Founded Year (ஆரம்பிக்கப்பட்ட ஆண்டு)',
      type: 'number',
      group: 'contacts_stats',
      description: 'பாடசாலை ஆரம்பிக்கப்பட்ட வருடம் (எ.கா: 1903)',
    }),
    defineField({
      name: 'totalStudents',
      title: 'Total Students Count (மாணவர் எண்ணிக்கை)',
      type: 'number',
      group: 'contacts_stats',
      description: 'தரம் 1 முதல் 13 வரையான மொத்த மாணவர் எண்ணிக்கை',
    }),
    defineField({
      name: 'totalTeachers',
      title: 'Total Teachers Count (ஆசிரியர்கள்)',
      type: 'number',
      group: 'contacts_stats',
      description: 'பட்டதாரி மற்றும் பயிற்றப்பட்ட ஆசிரியர்களின் எண்ணிக்கை',
    }),
    defineField({
      name: 'awardsCount',
      title: 'Total Awards / National Honors (விருதுகள்)',
      type: 'number',
      group: 'contacts_stats',
      description: 'தேசிய, மாகாண மற்றும் மாவட்ட மட்டத்தில் வென்ற மொத்த கௌரவங்கள்',
    }),

    // Principal Group
    defineField({
      name: 'principalName_ta',
      title: 'Principal Name (Tamil - அதிபர் பெயர்)',
      type: 'string',
      group: 'principal',
      description: 'தற்போதைய அதிபரின் முழுப் பெயர் (தமிழ்)',
      validation: (Rule) =>
        Rule.custom(requirePairedField('principalName_en', 'English')),
    }),
    defineField({
      name: 'principalName_en',
      title: 'Principal Name (English)',
      type: 'string',
      group: 'principal',
      description: 'Principal Full Name in English',
      validation: (Rule) =>
        Rule.custom(requirePairedField('principalName_ta', 'தமிழ்')),
    }),
    defineField({
      name: 'principalPhoto',
      title: 'Principal Photo (அதிபர் புகைப்படம்)',
      type: 'image',
      group: 'principal',
      description: 'அதிபரின் உத்தியோகபூர்வ தோற்றப் படம்',
      options: { hotspot: true },
    }),
    defineField({
      name: 'principalMessage_ta',
      title: 'Principal Message (Tamil - அதிபரின் உரை)',
      type: 'text',
      rows: 5,
      group: 'principal',
      description: 'முகப்புப் பக்கத்தில் தோன்றும் அதிபரின் வரவேற்புரை (தமிழ்)',
      validation: (Rule) =>
        Rule.custom(requirePairedField('principalMessage_en', 'English')),
    }),
    defineField({
      name: 'principalMessage_en',
      title: 'Principal Message (English)',
      type: 'text',
      rows: 5,
      group: 'principal',
      description: 'Principal welcome message in English for homepage',
      validation: (Rule) =>
        Rule.custom(requirePairedField('principalMessage_ta', 'தமிழ்')),
    }),
  ],
});
