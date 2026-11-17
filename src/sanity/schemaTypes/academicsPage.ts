import { defineField, defineType } from 'sanity';

export const academicsPageType = defineType({
  name: 'academicsPage',
  title: 'Academics & Campus Life (கல்வி மற்றும் இணைப்பாடவிதானம்)',
  type: 'document',
  groups: [
    {
      name: 'hero',
      title: '🌟 Hero & Cover (முகப்பு)',
      default: true,
    },
    {
      name: 'sections',
      title: '📚 Academic Divisions (கல்விப் பிரிவுகள்)',
    },
    {
      name: 'facilities',
      title: '🏛️ Facilities & Infrastructure (வளாக வசதிகள்)',
    },
    {
      name: 'clubs',
      title: '👥 Clubs & Societies (மன்றங்கள்)',
    },
    {
      name: 'sports',
      title: '🏆 Sports & Athletics (விளையாட்டுக்கள்)',
    },
  ],
  fields: [
    // ─── 1. PAGE HERO & COVER ───────────────────────────────────────────
    defineField({
      name: 'coverImage',
      title: 'Academics Hero Cover Photo (பாடசாலை பிரதான கல்வி முகப்புப் படம்)',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      description: 'Academics பக்கத்தின் தலைப்பில் தோன்றும் உண்மையான பாடசாலை புகைப்படம் (மாணவர்கள் / வகுப்பறை / ஆய்வுகூடம்)',
    }),
    defineField({
      name: 'heroTitleTa',
      title: 'Hero Title (Tamil - பிரதான தலைப்பு)',
      type: 'string',
      group: 'hero',
      description: 'எ.கா. கல்விப் பிரிவுகள் & வளாக வசதிகள்',
    }),
    defineField({
      name: 'heroTitleEn',
      title: 'Hero Title (English)',
      type: 'string',
      group: 'hero',
      description: 'e.g., Academic Streams & Campus Facilities',
    }),
    defineField({
      name: 'heroSubtitleTa',
      title: 'Hero Subtitle (Tamil - உப தலைப்பு)',
      type: 'text',
      rows: 2,
      group: 'hero',
      description: 'எ.கா. ஆரம்பப் பிரிவு முதல் க.பொ.த. உயர்தரப் பிரிவுகள் வரையான உயர்தரக் கல்விச் சூழல் மற்றும் நவீன வசதிகள்.',
    }),
    defineField({
      name: 'heroSubtitleEn',
      title: 'Hero Subtitle (English)',
      type: 'text',
      rows: 2,
      group: 'hero',
      description: 'e.g., Comprehensive collegiate curriculum from Primary through Advanced Level alongside modern learning infrastructure.',
    }),

    // ─── 2. ACADEMIC DIVISIONS / SECTIONS ──────────────────────────────
    defineField({
      name: 'sections',
      title: 'Academic Divisions (கற்றல் பிரிவுகள் & பாடத்திட்டம்)',
      type: 'array',
      group: 'sections',
      description: 'ஆரம்பப் பிரிவு, இடைநிலைப் பிரிவு, சாதாரண தரம், உயர்தரப் பிரிவுகள்',
      of: [
        {
          type: 'object',
          name: 'academicSection',
          title: 'Academic Division (கல்விப் பிரிவு)',
          fields: [
            defineField({
              name: 'titleTa',
              title: 'Division Name (Tamil - பிரிவின் பெயர்)',
              type: 'string',
              description: 'எ.கா. ஆரம்பப் பிரிவு / சாதாரண தரப் பிரிவு (O/L)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'titleEn',
              title: 'Division Name (English)',
              type: 'string',
              description: 'e.g., Primary Section / Senior Secondary (G.C.E. O/L)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'gradeBadgeTa',
              title: 'Grades Badge (Tamil - தரங்கள்)',
              type: 'string',
              description: 'எ.கா. தரம் 1 முதல் தரம் 5 வரை / தரம் 10 மற்றும் தரம் 11',
            }),
            defineField({
              name: 'gradeBadgeEn',
              title: 'Grades Badge (English)',
              type: 'string',
              description: 'e.g., Grades 1 to 5 / Grades 10 & 11',
            }),
            defineField({
              name: 'descriptionTa',
              title: 'Description (Tamil - விபரம்)',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'descriptionEn',
              title: 'Description (English)',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'subjectsTa',
              title: 'Key Subjects / Streams (Tamil - முக்கிய பாடங்கள்)',
              type: 'array',
              of: [{ type: 'string' }],
              options: { layout: 'tags' },
            }),
            defineField({
              name: 'subjectsEn',
              title: 'Key Subjects / Streams (English)',
              type: 'array',
              of: [{ type: 'string' }],
              options: { layout: 'tags' },
            }),
            defineField({
              name: 'image',
              title: 'Section Photo (வகுப்புப் படம் - விரும்பினால்)',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: 'titleTa',
              subtitle: 'gradeBadgeEn',
              media: 'image',
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || 'Academic Division',
                subtitle: subtitle || '',
                media,
              };
            },
          },
        },
      ],
    }),

    // ─── 3. CAMPUS FACILITIES & LABS ───────────────────────────────────
    defineField({
      name: 'facilities',
      title: 'School Facilities & Labs (பாடசாலை நவீன வளாக வசதிகள்)',
      type: 'array',
      group: 'facilities',
      description: 'விஞ்ஞான ஆய்வுகூடம், கணினி அலகு, நூலகம், மைதானம், அழகியல் அரங்கம் முதலியன',
      of: [
        {
          type: 'object',
          name: 'facilityItem',
          title: 'Facility (வளாக வசதி)',
          fields: [
            defineField({
              name: 'nameTa',
              title: 'Facility Name (Tamil - வசதியின் பெயர்)',
              type: 'string',
              description: 'எ.கா. கணினி அலகு (Computer Unit / ICT Lab)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'nameEn',
              title: 'Facility Name (English)',
              type: 'string',
              description: 'e.g., Computer Unit (ICT Laboratory)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'tagTa',
              title: 'Badge Tag (Tamil - வகை/வகைப்பாடு)',
              type: 'string',
              description: 'எ.கா. தொழினுட்ப ஆய்வு மையம் / செய்முறை அலகு',
            }),
            defineField({
              name: 'tagEn',
              title: 'Badge Tag (English)',
              type: 'string',
              description: 'e.g., Digital Learning Center / Practical Unit',
            }),
            defineField({
              name: 'descriptionTa',
              title: 'Description (Tamil - விபரம்)',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'descriptionEn',
              title: 'Description (English)',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'featuresTa',
              title: 'Key Features (Tamil - சிறப்பம்சங்கள்)',
              type: 'array',
              of: [{ type: 'string' }],
              options: { layout: 'tags' },
            }),
            defineField({
              name: 'featuresEn',
              title: 'Key Features (English)',
              type: 'array',
              of: [{ type: 'string' }],
              options: { layout: 'tags' },
            }),
            defineField({
              name: 'image',
              title: 'Facility Photo (வசதியின் நிழற்படம்)',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: 'nameTa',
              subtitle: 'nameEn',
              media: 'image',
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || 'Facility',
                subtitle: subtitle || '',
                media,
              };
            },
          },
        },
      ],
    }),

    // ─── 4. CLUBS & SOCIETIES ─────────────────────────────────────────
    defineField({
      name: 'clubs',
      title: 'Clubs & Societies (மாணவர் மன்றங்கள் & சங்கங்கள்)',
      type: 'array',
      group: 'clubs',
      description: 'கலா மன்றம், விஞ்ஞான மன்றம், ஆங்கில மன்றம், கணித மன்றம், வணிக மன்றம் போன்றவை',
      of: [
        {
          type: 'object',
          name: 'clubItem',
          title: 'Club / Society (மன்றம் / சங்கம்)',
          fields: [
            defineField({
              name: 'nameTa',
              title: 'Club Name (Tamil - மன்றத்தின் பெயர்)',
              type: 'string',
              description: 'எ.கா. கலா மன்றம் / விஞ்ஞான மன்றம்',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'nameEn',
              title: 'Club Name (English)',
              type: 'string',
              description: 'e.g., Arts & Cultural Club / Science Club',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'categoryTa',
              title: 'Category (Tamil - பிரிவு)',
              type: 'string',
              description: 'எ.கா. கலை & கலாச்சாரம் / விஞ்ஞானம் / வணிகம்',
            }),
            defineField({
              name: 'categoryEn',
              title: 'Category (English)',
              type: 'string',
              description: 'e.g., Arts & Culture / Science / Commerce',
            }),
            defineField({
              name: 'descriptionTa',
              title: 'Description (Tamil - விபரம்)',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'descriptionEn',
              title: 'Description (English)',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'teacherInCharge',
              title: 'Teacher-in-Charge / Advisor (பொறுப்பாசிரியர் - விரும்பினால்)',
              type: 'string',
            }),
            defineField({
              name: 'activitiesTa',
              title: 'Key Activities (Tamil - முக்கிய நடவடிக்கைகள்)',
              type: 'array',
              of: [{ type: 'string' }],
              options: { layout: 'tags' },
            }),
            defineField({
              name: 'activitiesEn',
              title: 'Key Activities (English)',
              type: 'array',
              of: [{ type: 'string' }],
              options: { layout: 'tags' },
            }),
            defineField({
              name: 'image',
              title: 'Club Photo / Banner (மன்ற நிழற்படம் - விரும்பினால்)',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: 'nameTa',
              subtitle: 'nameEn',
              media: 'image',
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || 'Club',
                subtitle: subtitle || '',
                media,
              };
            },
          },
        },
      ],
    }),

    // ─── 5. SPORTS & ATHLETICS ────────────────────────────────────────
    defineField({
      name: 'sports',
      title: 'Sports & Athletics (விளையாட்டுத் துறை & சாதனைகள்)',
      type: 'array',
      group: 'sports',
      description: 'உதைபந்தாட்டம், தடகள மெய்வல்லுனர், துடுப்பாட்டம், பூப்பந்தாட்டம் போன்றவை',
      of: [
        {
          type: 'object',
          name: 'sportItem',
          title: 'Sport Discipline (விளையாட்டுப் பிரிவு)',
          fields: [
            defineField({
              name: 'nameTa',
              title: 'Sport Name (Tamil - விளையாட்டின் பெயர்)',
              type: 'string',
              description: 'எ.கா. உதைபந்தாட்டம் (Football)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'nameEn',
              title: 'Sport Name (English)',
              type: 'string',
              description: 'e.g., Football / Track & Field Athletics',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'descriptionTa',
              title: 'Description (Tamil - விபரம்)',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'descriptionEn',
              title: 'Description (English)',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'achievementsTa',
              title: 'Key Achievement (Tamil - பிரதான சாதனை/வெற்றி)',
              type: 'string',
              description: 'எ.கா. வடமேல் மாகாண தங்கப் பதக்கம் (2025, 2024, 2023)',
            }),
            defineField({
              name: 'achievementsEn',
              title: 'Key Achievement (English)',
              type: 'string',
              description: 'e.g., North Western Provincial Gold Medallists',
            }),
            defineField({
              name: 'image',
              title: 'Sport Photo (விளையாட்டு நிழற்படம்)',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: 'nameTa',
              subtitle: 'achievementsEn',
              media: 'image',
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || 'Sport',
                subtitle: subtitle || '',
                media,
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
      media: 'coverImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'Academics & Campus Life (கல்வி மற்றும் இணைப்பாடவிதானம்)',
        subtitle: subtitle || 'Hero, Divisions, Facilities, Clubs, Sports',
        media,
      };
    },
  },
});
