import { defineField, defineType } from 'sanity';

export const principalSectionType = defineType({
  name: 'principalSection',
  title: "Principal's Leadership Message (அதிபர் உரை)",
  type: 'document',
  groups: [
    { name: 'tamil', title: 'தமிழ் (Tamil)', default: true },
    { name: 'english', title: 'English' },
    { name: 'photo', title: 'புகைப்படம் (Portrait Photo)' },
  ],
  fields: [
    defineField({
      name: 'principalBadgeTa',
      title: 'Section Badge (Tamil - பகுதி அடையாளம்)',
      type: 'string',
      group: 'tamil',
      initialValue: 'அதிபர் செய்தி',
    }),
    defineField({
      name: 'principalBadgeEn',
      title: 'Section Badge (English)',
      type: 'string',
      group: 'english',
      initialValue: 'LEADERSHIP MESSAGE',
    }),
    defineField({
      name: 'principalHeadingTa',
      title: 'Section Heading (Tamil - தலைப்பு)',
      type: 'string',
      group: 'tamil',
      initialValue: 'அதிபர் அவர்களின் வரவேற்புரை',
    }),
    defineField({
      name: 'principalHeadingEn',
      title: 'Section Heading (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Message from the Principal',
    }),
    defineField({
      name: 'principalQuoteTa',
      title: 'Highlighted Quote (Tamil - பொன்மொழி)',
      type: 'text',
      rows: 2,
      group: 'tamil',
      initialValue:
        'ஒழுக்கமும் கல்வியுமே எமது மாணவர்களை ஒளிரச் செய்யும் நற்பண்புகள்.',
    }),
    defineField({
      name: 'principalQuoteEn',
      title: 'Highlighted Quote (English)',
      type: 'text',
      rows: 2,
      group: 'english',
      initialValue:
        'Discipline and knowledge are the enduring virtues that illuminate our students’ future.',
    }),
    defineField({
      name: 'principalMessageTa',
      title: 'Short Welcome Message for Home Card (Tamil - முகப்பு உரைச் சுருக்கம்)',
      type: 'text',
      rows: 6,
      group: 'tamil',
      initialValue:
        'பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் இணையத்தளத்திற்கு உங்களை அன்புடன் வரவேற்கின்றோம். 1903 ஆம் ஆண்டு ஸ்தாபிக்கப்பட்ட எமது பாடசாலை, 123 ஆண்டுகளுக்கும் மேலாக கிராமிய சமூகத்தின் கல்வி, கலாசாரம் மற்றும் மனிதநேய விழுமியங்களை வளர்த்து வருகின்றது. கல்வியில் சிறந்து விளங்கும் மாணவர்களை மட்டுமல்லாது, சிறந்த ஒழுக்கமும் சமூக அக்கறையும் கொண்ட நற்பிரஜைகளை உருவாக்குவதே எமது தலையாய பணியாகும்.',
    }),
    defineField({
      name: 'principalMessageEn',
      title: 'Short Welcome Message for Home Card (English)',
      type: 'text',
      rows: 6,
      group: 'english',
      initialValue:
        'A warm welcome to the official digital portal of P/Udappu Tamil Maha Vidyalayam. Established in 1903, our school has served as a beacon of learning, cultural pride, and academic advancement for over 123 years. Beyond textbook curriculum, our mission is empowering resilient, empathetic, and accomplished young citizens grounded in integrity.',
    }),
    defineField({
      name: 'fullMessageTa',
      title: 'Full Address for About Us Page (Tamil - முழுமையான உரை)',
      type: 'text',
      rows: 10,
      group: 'tamil',
      description: 'எம்மைப் பற்றி பக்கத்தில் தோன்றும் முழுமையான அதிபர் உரை',
    }),
    defineField({
      name: 'fullMessageEn',
      title: 'Full Address for About Us Page (English)',
      type: 'text',
      rows: 10,
      group: 'english',
      description: 'Principal full address in English (Strictly NO Type 1C or 7.8 Acres)',
    }),
    defineField({
      name: 'principalNameTa',
      title: 'Principal Full Name (Tamil - அதிபர் பெயர்)',
      type: 'string',
      group: 'tamil',
      initialValue: 'திரு. பூ. சுகந்தன்',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'principalNameEn',
      title: 'Principal Full Name (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Mr. Poo. Suganthan',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'principalDesignationTa',
      title: 'Principal Designation (Tamil - பதவி நிலை)',
      type: 'string',
      group: 'tamil',
      initialValue: 'அதிபர் (இலங்கை அதிபர் சேவை - SLPS III)',
    }),
    defineField({
      name: 'principalDesignationEn',
      title: 'Principal Designation (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Principal (SLPS III)',
    }),
    defineField({
      name: 'principalPhoto',
      title: 'Principal Portrait Photo (அதிபர் புகைப்படம்)',
      type: 'image',
      group: 'photo',
      options: { hotspot: true },
      description: 'அதிபர் அவர்களின் உத்தியோகபூர்வ தோற்றப் படம்',
    }),
    defineField({
      name: 'principalCtaLabelTa',
      title: 'Read More Button Label (Tamil)',
      type: 'string',
      group: 'tamil',
      initialValue: 'முழு உரையையும் வாசிக்க',
    }),
    defineField({
      name: 'principalCtaLabelEn',
      title: 'Read More Button Label (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Read Full Message',
    }),
  ],
  preview: {
    select: {
      nameTa: 'principalNameTa',
      nameEn: 'principalNameEn',
      titleTa: 'principalDesignationTa',
      media: 'principalPhoto',
    },
    prepare({ nameTa, nameEn, titleTa, media }) {
      return {
        title: `${nameTa || nameEn || 'Mr. Poo. Suganthan'} — Principal`,
        subtitle: titleTa || 'இலங்கை அதிபர் சேவை (SLPS III)',
        media,
      };
    },
  },
});
