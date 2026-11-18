import { defineField, defineType } from 'sanity';
import { MultiPhotoUploadInput } from '../components/MultiPhotoUploadInput';

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page (முகப்புப் பக்கம்)',
  type: 'document',
  groups: [
    {
      name: 'hero_admissions',
      title: '🌟 Hero & Admissions (முகப்பு & சேர்க்கை)',
      default: true,
    },
    {
      name: 'stats',
      title: '📊 Statistics & Highlights (முக்கிய விபரங்கள்)',
    },
    {
      name: 'principal',
      title: '🎓 Principal Leadership (அதிபர் உரை)',
    },
    {
      name: 'contact_office',
      title: '📞 Contact & Office Info (தொடர்பு & அலுவலகம்)',
    },
  ],
  fields: [
    // ══════════════════════════════════════════════════════════════════════════
    // TAB 1: Hero & Admissions Banner
    // ══════════════════════════════════════════════════════════════════════════
    defineField({
      name: 'heroBadgeTa',
      title: 'Heritage Badge (Tamil - பாரம்பரிய அடைமொழி)',
      type: 'string',
      group: 'hero_admissions',
      description: 'எ.கா: 123+ ஆண்டுகால கல்விப் பாரம்பரியம்',
      initialValue: '123+ ஆண்டுகால கல்விப் பாரம்பரியம்',
    }),
    defineField({
      name: 'heroBadgeEn',
      title: 'Heritage Badge (English)',
      type: 'string',
      group: 'hero_admissions',
      description: 'e.g., 123+ Years of Educational Legacy',
      initialValue: '123+ Years of Educational Legacy',
    }),
    defineField({
      name: 'heroTitleTa',
      title: 'School Name / Main Title (Tamil - பிரதான தலைப்பு)',
      type: 'string',
      group: 'hero_admissions',
      description: 'பாடசாலையின் உத்தியோகபூர்வ தமிழ் பெயர்',
      initialValue: 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்',
    }),
    defineField({
      name: 'heroTitleEn',
      title: 'School Name / Main Title (English)',
      type: 'string',
      group: 'hero_admissions',
      description: 'Official School Name in English',
      initialValue: 'P/Udappu Tamil Maha Vidyalayam',
    }),
    defineField({
      name: 'heroSubtitleTa',
      title: 'Vision / Tagline (Tamil - குறிக்கோள் உரை)',
      type: 'text',
      rows: 3,
      group: 'hero_admissions',
      description: 'முகப்புப் பின்னணிப் படத்தில் தோன்றும் விபரம்',
      initialValue:
        '1903 முதல் 123+ ஆண்டுகால வரலாற்றுப் புகழ்பெற்ற கல்வி நிறுவனம். ஒழுக்கம், அறிவு மற்றும் தலைமைத்துவப் பண்புகளுடன் எதிர்கால சந்ததியை உருவாக்குகின்றோம்.',
    }),
    defineField({
      name: 'heroSubtitleEn',
      title: 'Vision / Tagline (English)',
      type: 'text',
      rows: 3,
      group: 'hero_admissions',
      description: 'Tagline displayed on the main hero banner',
      initialValue:
        'A distinguished collegiate institution since 1903. Inspiring academic excellence, cultural values, and enlightened leadership for 123+ proud years.',
    }),
    defineField({
      name: 'mottoTa',
      title: 'School Motto (Tamil - நன்மொழி / தாரக மந்திரம்)',
      type: 'string',
      group: 'hero_admissions',
      description: 'பாடசாலையின் உத்தியோகபூர்வ 3 தூண்கள்: ஓது - உணர் - ஒழுகு',
      initialValue: 'ஓது - உணர் - ஒழுகு',
    }),
    defineField({
      name: 'mottoEn',
      title: 'School Motto (English)',
      type: 'string',
      group: 'hero_admissions',
      description: 'Official 3 Pillars: Learn • Realize • Practice',
      initialValue: 'Learn • Realize • Practice',
    }),
    defineField({
      name: 'heroCoverImage',
      title: 'Hero Primary Background Image (பிரதான முகப்புப் படம்)',
      type: 'image',
      options: { hotspot: true },
      group: 'hero_admissions',
      description: 'முகப்பில் தோன்றும் உயர்தரப் புகைப்படம் (நுழைவாயில் / வளாகம்)',
    }),
    defineField({
      name: 'photos',
      title: 'Hero Background Slideshow Photos (முகப்புப் படங்கள்)',
      type: 'array',
      group: 'hero_admissions',
      description: 'முகப்புப் பின்னணியில் சுழலும் கூடுதல் புகைப்படங்கள் (ஒரே நேரத்தில் பல படங்களை பதிவேற்றலாம்)',
      of: [{ type: 'image', options: { hotspot: true } }],
      options: { layout: 'grid' },
      components: {
        input: MultiPhotoUploadInput,
      },
    }),
    defineField({
      name: 'heroCtaPrimaryLabelTa',
      title: 'Primary CTA Label (Tamil - பிரதான பொத்தான்)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'அறிவித்தல்கள்',
    }),
    defineField({
      name: 'heroCtaPrimaryLabelEn',
      title: 'Primary CTA Label (English)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'School Notices',
    }),
    defineField({
      name: 'heroCtaPrimaryUrl',
      title: 'Primary CTA URL (இணைப்பு)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: '#notices-section',
    }),
    defineField({
      name: 'heroCtaSecondaryLabelTa',
      title: 'Secondary CTA Label (Tamil - இரண்டாம் பொத்தான்)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'எம்மைப் பற்றி',
    }),
    defineField({
      name: 'heroCtaSecondaryLabelEn',
      title: 'Secondary CTA Label (English)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'Explore School',
    }),
    defineField({
      name: 'heroCtaSecondaryUrl',
      title: 'Secondary CTA URL (இணைப்பு)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: '/about',
    }),

    // Admissions 2026 Strip
    defineField({
      name: 'admissionsEnabled',
      title: 'Enable Admissions Banner (மாணவர் சேர்க்கை அறிவிப்பு இயக்கம்)',
      type: 'boolean',
      group: 'hero_admissions',
      initialValue: true,
    }),
    defineField({
      name: 'admissionsBadgeTa',
      title: 'Admissions Badge (Tamil)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'மாணவர் சேர்க்கை 2026 ஆரம்பம்',
    }),
    defineField({
      name: 'admissionsBadgeEn',
      title: 'Admissions Badge (English)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'Admissions Open 2026',
    }),
    defineField({
      name: 'admissionsTitleTa',
      title: 'Admissions Title (Tamil)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'தரம் 1 மாணவர் சேர்க்கை விண்ணப்பப் படிவம்',
    }),
    defineField({
      name: 'admissionsTitleEn',
      title: 'Admissions Title (English)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'Grade 1 Student Admission Application Form',
    }),
    defineField({
      name: 'admissionsDescriptionTa',
      title: 'Admissions Description (Tamil)',
      type: 'text',
      rows: 2,
      group: 'hero_admissions',
      initialValue:
        '2026 ஆம் கல்வியாண்டுக்கான தரம் 1 சேர்க்கை விண்ணப்பப் படிவத்தினை பதிவிறக்கம் செய்து பூர்த்தி செய்து சமர்ப்பிக்கவும்.',
    }),
    defineField({
      name: 'admissionsDescriptionEn',
      title: 'Admissions Description (English)',
      type: 'text',
      rows: 2,
      group: 'hero_admissions',
      initialValue:
        'Download the official Grade 1 admission application PDF, complete the required details, and submit it to the school office.',
    }),
    defineField({
      name: 'admissionsButtonLabelTa',
      title: 'Admissions Button Label (Tamil)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'விண்ணப்பப் படிவத்தைப் பதிவிறக்குக (PDF)',
    }),
    defineField({
      name: 'admissionsButtonLabelEn',
      title: 'Admissions Button Label (English)',
      type: 'string',
      group: 'hero_admissions',
      initialValue: 'Download Application (PDF)',
    }),
    defineField({
      name: 'admissionsFile',
      title: 'Admissions Application PDF File (விண்ணப்பப் படிவம் PDF)',
      type: 'file',
      group: 'hero_admissions',
      options: {
        accept: '.pdf',
      },
    }),
    defineField({
      name: 'admissionsUrl',
      title: 'Admissions Form URL (Fallback Link - மாற்று இணைப்பு)',
      type: 'string',
      group: 'hero_admissions',
      description: 'எ.கா: /grade1-application.pdf',
      initialValue: '/grade1-application.pdf',
    }),

    // ══════════════════════════════════════════════════════════════════════════
    // TAB 2: Statistics & Highlights Cards (Add / Edit / Remove)
    // ══════════════════════════════════════════════════════════════════════════
    defineField({
      name: 'statCards',
      title: 'Highlight Statistic Cards (முக்கிய சாதனை அட்டைகள்)',
      type: 'array',
      group: 'stats',
      description: 'முகப்புப் பக்கத்தில் தோன்றும் 4 சாதனை எண்கள் (சேர்க்க / திருத்த / நீக்கலாம்)',
      of: [
        {
          type: 'object',
          name: 'statCard',
          title: 'Statistic Card',
          fields: [
            defineField({
              name: 'value',
              title: 'Value / Number (எண் / பெறுமானம்)',
              type: 'string',
              description: 'எ.கா: 123+, 451+, 37, 89%',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'labelTa',
              title: 'Label (Tamil - தலைப்பு)',
              type: 'string',
              description: 'எ.கா: கல்விப் பாரம்பரியம்',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'labelEn',
              title: 'Label (English)',
              type: 'string',
              description: 'e.g., Years of Excellence',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'subtextTa',
              title: 'Subtext (Tamil - உப குறிப்பு)',
              type: 'string',
              description: 'எ.கா: 1903 முதல் தொடரும் நற்பணி',
            }),
            defineField({
              name: 'subtextEn',
              title: 'Subtext (English)',
              type: 'string',
              description: 'e.g., Since 1903 Foundation',
            }),
            defineField({
              name: 'icon',
              title: 'Card Icon (சின்னம்)',
              type: 'string',
              options: {
                list: [
                  { title: '📅 Calendar / History (ஆண்டு / வரலாறு)', value: 'calendar' },
                  { title: '👥 Users / Students (மாணவர்கள்)', value: 'users' },
                  { title: '🎓 Graduation Cap / Faculty (ஆசிரியர்கள்)', value: 'graduationCap' },
                  { title: '🏆 Trophy / Excellence (வெற்றி / உயர்கல்வி)', value: 'trophy' },
                  { title: '🎖️ Award / Honors (விருதுகள்)', value: 'award' },
                  { title: '📖 Book / Curriculum (பாடவிதானம்)', value: 'bookOpen' },
                  { title: '🏛️ Building / Campus (வளாகம்)', value: 'building' },
                  { title: '✨ Sparkles / Star (சிறப்பு)', value: 'sparkles' },
                ],
              },
              initialValue: 'calendar',
            }),
          ],
          preview: {
            select: {
              title: 'value',
              labelEn: 'labelEn',
              labelTa: 'labelTa',
              icon: 'icon',
            },
            prepare({ title, labelEn, labelTa, icon }) {
              return {
                title: `${title || ''} — ${labelTa || labelEn || 'Stat Card'}`,
                subtitle: `Icon: ${icon || 'default'}`,
              };
            },
          },
        },
      ],
    }),

    // ══════════════════════════════════════════════════════════════════════════
    // TAB 3: Principal's Leadership Message (Home Card)
    // ══════════════════════════════════════════════════════════════════════════
    defineField({
      name: 'principalBadgeTa',
      title: 'Section Badge (Tamil - பகுதி அடையாளம்)',
      type: 'string',
      group: 'principal',
      initialValue: 'அதிபர் செய்தி',
    }),
    defineField({
      name: 'principalBadgeEn',
      title: 'Section Badge (English)',
      type: 'string',
      group: 'principal',
      initialValue: 'LEADERSHIP MESSAGE',
    }),
    defineField({
      name: 'principalHeadingTa',
      title: 'Section Heading (Tamil - தலைப்பு)',
      type: 'string',
      group: 'principal',
      initialValue: 'அதிபர் அவர்களின் வரவேற்புரை',
    }),
    defineField({
      name: 'principalHeadingEn',
      title: 'Section Heading (English)',
      type: 'string',
      group: 'principal',
      initialValue: 'Message from the Principal',
    }),
    defineField({
      name: 'principalQuoteTa',
      title: 'Highlighted Quote (Tamil - பொன்மொழி)',
      type: 'text',
      rows: 2,
      group: 'principal',
      initialValue:
        'ஒழுக்கமும் கல்வியுமே எமது மாணவர்களை ஒளிரச் செய்யும் நற்பண்புகள்.',
    }),
    defineField({
      name: 'principalQuoteEn',
      title: 'Highlighted Quote (English)',
      type: 'text',
      rows: 2,
      group: 'principal',
      initialValue:
        'Discipline and knowledge are the enduring virtues that illuminate our students’ future.',
    }),
    defineField({
      name: 'principalMessageTa',
      title: 'Welcome Message (Tamil - உரைச் சுருக்கம்)',
      type: 'text',
      rows: 6,
      group: 'principal',
      initialValue:
        'பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் இணையத்தளத்திற்கு உங்களை அன்புடன் வரவேற்கின்றோம். 1903 ஆம் ஆண்டு ஸ்தாபிக்கப்பட்ட எமது பாடசாலை, 123 ஆண்டுகளுக்கும் மேலாக கிராமிய சமூகத்தின் கல்வி, கலாசாரம் மற்றும் மனிதநேய விழுமியங்களை வளர்த்து வருகின்றது. கல்வியில் சிறந்து விளங்கும் மாணவர்களை மட்டுமல்லாது, சிறந்த ஒழுக்கமும் சமூக அக்கறையும் கொண்ட நற்பிரஜைகளை உருவாக்குவதே எமது தலையாய பணியாகும்.',
    }),
    defineField({
      name: 'principalMessageEn',
      title: 'Welcome Message (English)',
      type: 'text',
      rows: 6,
      group: 'principal',
      initialValue:
        'A warm welcome to the official digital portal of P/Udappu Tamil Maha Vidyalayam. Established in 1903, our school has served as a beacon of learning, cultural pride, and academic advancement for over 123 years. Beyond textbook curriculum, our mission is empowering resilient, empathetic, and accomplished young citizens grounded in integrity.',
    }),
    defineField({
      name: 'principalNameTa',
      title: 'Principal Full Name (Tamil - அதிபர் பெயர்)',
      type: 'string',
      group: 'principal',
      initialValue: 'திரு. பூ. சுகந்தன்',
    }),
    defineField({
      name: 'principalNameEn',
      title: 'Principal Full Name (English)',
      type: 'string',
      group: 'principal',
      initialValue: 'Mr. Poo. Suganthan',
    }),
    defineField({
      name: 'principalDesignationTa',
      title: 'Principal Designation (Tamil - பதவி நிலை)',
      type: 'string',
      group: 'principal',
      initialValue: 'அதிபர் (இலங்கை அதிபர் சேவை - SLPS III)',
    }),
    defineField({
      name: 'principalDesignationEn',
      title: 'Principal Designation (English)',
      type: 'string',
      group: 'principal',
      initialValue: 'Principal (SLPS III)',
    }),
    defineField({
      name: 'principalPhoto',
      title: 'Principal Portrait Photo (அதிபர் புகைப்படம்)',
      type: 'image',
      group: 'principal',
      options: { hotspot: true },
      description: 'அதிபர் அவர்களின் உத்தியோகபூர்வ தோற்றப் படம்',
    }),
    defineField({
      name: 'principalCtaLabelTa',
      title: 'Read More Button Label (Tamil)',
      type: 'string',
      group: 'principal',
      initialValue: 'முழு உரையையும் வாசிக்க',
    }),
    defineField({
      name: 'principalCtaLabelEn',
      title: 'Read More Button Label (English)',
      type: 'string',
      group: 'principal',
      initialValue: 'Read Full Message',
    }),

    // ══════════════════════════════════════════════════════════════════════════
    // TAB 4: School Contact & Office Info (Header, Footer & Contact Page)
    // ══════════════════════════════════════════════════════════════════════════
    defineField({
      name: 'schoolNameTa',
      title: 'School Name (Tamil - பாடசாலை பெயர்)',
      type: 'string',
      group: 'contact_office',
      initialValue: 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்',
    }),
    defineField({
      name: 'schoolNameEn',
      title: 'School Name (English)',
      type: 'string',
      group: 'contact_office',
      initialValue: 'P/Udappu Tamil Maha Vidyalayam',
    }),
    defineField({
      name: 'addressTa',
      title: 'Postal Address (Tamil - அஞ்சல் முகவரி)',
      type: 'string',
      group: 'contact_office',
      initialValue: 'உடப்பு-03, சிலாபம், புத்தளம் மாவட்டம், வடமேல் மாகாணம்',
    }),
    defineField({
      name: 'addressEn',
      title: 'Postal Address (English)',
      type: 'string',
      group: 'contact_office',
      initialValue: 'Udappu-03, Chilaw, Puttalam District, North Western Province, Sri Lanka',
    }),
    defineField({
      name: 'phone',
      title: 'Telephone (தொலைபேசி இலக்கம்)',
      type: 'string',
      group: 'contact_office',
      initialValue: '032-2258658',
    }),
    defineField({
      name: 'email',
      title: 'Official Email (மின்னஞ்சல்)',
      type: 'string',
      group: 'contact_office',
      initialValue: 'udapputmv@gmail.com',
    }),
    defineField({
      name: 'censusNo',
      title: 'Census No (கணக்கெடுப்பு இலக்கம்)',
      type: 'string',
      group: 'contact_office',
      initialValue: '18136',
    }),
    defineField({
      name: 'schoolId',
      title: 'School ID (பாடசாலை இலக்கம்)',
      type: 'string',
      group: 'contact_office',
      initialValue: '85323',
    }),
    defineField({
      name: 'foundedYear',
      title: 'Founded Year (ஸ்தாபிக்கப்பட்ட ஆண்டு)',
      type: 'number',
      group: 'contact_office',
      initialValue: 1903,
    }),
    defineField({
      name: 'urgentTickerTa',
      title: 'Urgent Ticker Notice (Tamil - அவசர ஓடும் செய்தி)',
      type: 'string',
      group: 'contact_office',
      initialValue: '2026 ஆம் கல்வியாண்டுக்கான தரம் 1 மாணவர் சேர்க்கை ஆரம்பமாகியுள்ளது!',
    }),
    defineField({
      name: 'urgentTickerEn',
      title: 'Urgent Ticker Notice (English)',
      type: 'string',
      group: 'contact_office',
      initialValue: 'Grade 1 Student Admissions for the 2026 Academic Year are Now Open!',
    }),
    defineField({
      name: 'officeHoursRows',
      title: 'Administrative Office Hours (அலுவலக வேலை நேரங்கள்)',
      type: 'array',
      group: 'contact_office',
      description: 'தொடர்பு பக்கத்தில் தோன்றும் அலுவலக நேர அட்டவணை வரிசைகள்',
      of: [
        {
          type: 'object',
          name: 'officeHoursRow',
          title: 'Office Hours Row',
          fields: [
            defineField({
              name: 'dayTa',
              title: 'Day / Label (Tamil)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'dayEn',
              title: 'Day / Label (English)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'hoursTa',
              title: 'Hours / Status (Tamil)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'hoursEn',
              title: 'Hours / Status (English)',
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
              title: 'dayTa',
              subtitle: 'hoursTa',
              isClosed: 'isClosed',
            },
            prepare({ title, subtitle, isClosed }) {
              return {
                title: title || 'Day',
                subtitle: isClosed ? '🔴 விடுமுறை / Closed' : subtitle || 'Hours',
              };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'heroTitleTa',
      subtitle: 'heroTitleEn',
      media: 'heroCoverImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'Home Page (முகப்புப் பக்கம்)',
        subtitle: subtitle || 'P/Udappu Tamil Maha Vidyalayam',
        media,
      };
    },
  },
});
