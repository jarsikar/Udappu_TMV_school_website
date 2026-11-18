import { defineField, defineType } from 'sanity';

export const aboutHeaderVisionType = defineType({
  name: 'aboutHeaderVision',
  title: 'Header, Vision & Mission (தொலைநோக்கு & பணிக்கூற்று)',
  type: 'document',
  groups: [
    { name: 'tamil', title: 'தமிழ் (Tamil)', default: true },
    { name: 'english', title: 'English' },
    { name: 'media', title: 'படம் (Cover Photo)' },
  ],
  fields: [
    defineField({
      name: 'badgeTa',
      title: 'Page Badge (Tamil - பகுதி அடையாளம்)',
      type: 'string',
      group: 'tamil',
      initialValue: '123+ ஆண்டுகால கல்விப் பாரம்பரியம்',
    }),
    defineField({
      name: 'badgeEn',
      title: 'Page Badge (English)',
      type: 'string',
      group: 'english',
      initialValue: '123+ Years of Educational Legacy',
    }),
    defineField({
      name: 'heroTitleTa',
      title: 'About Page Title (Tamil - பிரதான தலைப்பு)',
      type: 'string',
      group: 'tamil',
      initialValue: 'பாடசாலை வரலாறு & விழுமியங்கள்',
    }),
    defineField({
      name: 'heroTitleEn',
      title: 'About Page Title (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Our History, Vision & Values',
    }),
    defineField({
      name: 'heroSubtitleTa',
      title: 'About Page Subtitle (Tamil - உப தலைப்பு)',
      type: 'text',
      rows: 3,
      group: 'tamil',
      initialValue:
        '1903 ஆம் ஆண்டு கிராமத்தின் முன்னோடிகளால் விதைக்கப்பட்ட கல்வி விருட்சம், இன்று தலைமுறைகள் போற்றும் உன்னத கல்வி நிறுவனமாக மிளிர்கின்றது.',
    }),
    defineField({
      name: 'heroSubtitleEn',
      title: 'About Page Subtitle (English)',
      type: 'text',
      rows: 3,
      group: 'english',
      initialValue:
        'Sown in 1903 by visionary village founders, our school has blossomed across 123+ years into an accredited institution of academic distinction and moral integrity.',
    }),
    defineField({
      name: 'coverImage',
      title: 'About Page Hero Cover Image (முகப்புப் பின்னணிப் படம்)',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),

    // Vision
    defineField({
      name: 'visionHeadingTa',
      title: 'Vision Heading (Tamil - தொலைநோக்கு தலைப்பு)',
      type: 'string',
      group: 'tamil',
      initialValue: 'எமது தொலைநோக்கு (Vision)',
    }),
    defineField({
      name: 'visionHeadingEn',
      title: 'Vision Heading (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Our Vision',
    }),
    defineField({
      name: 'visionStatementTa',
      title: 'Vision Statement (Tamil - தொலைநோக்கு உரை)',
      type: 'text',
      rows: 4,
      group: 'tamil',
      initialValue:
        'அறிவு, ஒழுக்கம், மனிதநேயம் மற்றும் தலைமைத்துவப் பண்புகளுடன் கூடிய சிறந்த நற்பிரஜைகளை உருவாக்கி, எதிர்கால சமூக சவால்களை வெற்றிகரமாக எதிர்கொள்ளும் திறன்மிக்கவர்களாக அவர்களை மிளிரச் செய்தல்.',
    }),
    defineField({
      name: 'visionStatementEn',
      title: 'Vision Statement (English)',
      type: 'text',
      rows: 4,
      group: 'english',
      initialValue:
        'Nurturing intellectually enlightened, ethically upright, and socially responsible citizens empowered to excel in higher horizons and navigate global challenges with resilience.',
    }),

    // Mission (Strictly பணிக்கூற்று in Tamil)
    defineField({
      name: 'missionHeadingTa',
      title: 'Mission Heading (Tamil - பணிக்கூற்று தலைப்பு)',
      type: 'string',
      group: 'tamil',
      description: 'Strictly official Tamil term: பணிக்கூற்று',
      initialValue: 'எமது பணிக்கூற்று (Mission)',
    }),
    defineField({
      name: 'missionHeadingEn',
      title: 'Mission Heading (English)',
      type: 'string',
      group: 'english',
      initialValue: 'Our Mission',
    }),
    defineField({
      name: 'missionStatementTa',
      title: 'Mission Statement (Tamil - பணிக்கூற்று உரை)',
      type: 'text',
      rows: 5,
      group: 'tamil',
      description: 'Strictly NO Type 1C or 7.8 Acres references',
      initialValue:
        'சகல வசதிகளையும் கொண்ட கல்விச் சூழலில், மாணவர்களின் முழுமையான ஆற்றல்களையும் தனித்திறமைகளையும் வெளிக்கொணர்ந்து, நவீன தொழில்நுட்பம், கலை மற்றும் விளையாட்டுத் துறைகளில் சிறந்து விளங்கச் செய்து, நற்பண்புகள் நிறைந்த முழுமனிதனாக அவர்களை உருவாக்குதல்.',
    }),
    defineField({
      name: 'missionStatementEn',
      title: 'Mission Statement (English)',
      type: 'text',
      rows: 5,
      group: 'english',
      description: 'Strictly NO Type 1C or 7.8 Acres references',
      initialValue:
        'To provide an enriching collegiate ecosystem that unlocks every learner’s cognitive and creative potential through dedicated educators, holistic development in academic streams, aesthetic arts, and sports, fostering self-disciplined, productive leaders for our nation.',
    }),
  ],
  preview: {
    select: {
      title: 'heroTitleTa',
      subtitle: 'heroTitleEn',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'About Us Header & Vision',
        subtitle: subtitle || 'தொலைநோக்கு & பணிக்கூற்று',
      };
    },
  },
});
