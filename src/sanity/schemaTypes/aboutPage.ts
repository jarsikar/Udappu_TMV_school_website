import { defineField, defineType } from 'sanity';

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About Us Page (எம்மைப் பற்றி)',
  type: 'document',
  groups: [
    {
      name: 'header_vision_mission',
      title: '🎯 Header & Vision-Mission (தலைப்பு & தொலைநோக்கு - பணிக்கூற்று)',
      default: true,
    },
    {
      name: 'principal_full',
      title: '🎓 Principal Full Message (அதிபர் முழு உரை)',
    },
    {
      name: 'pillars_history',
      title: '🏛️ Pillars & Milestones (விழுமியங்கள் & வரலாற்றுப் பாதை)',
    },
    {
      name: 'registry_anthem',
      title: '📜 Registry & School Anthem (பதிவு & கல்லூரி கீதம்)',
    },
  ],
  fields: [
    // ══════════════════════════════════════════════════════════════════════════
    // TAB 1: Header, Vision & Mission (பணிக்கூற்று)
    // ══════════════════════════════════════════════════════════════════════════
    defineField({
      name: 'badgeTa',
      title: 'Page Badge (Tamil - பகுதி அடையாளம்)',
      type: 'string',
      group: 'header_vision_mission',
      initialValue: '123+ ஆண்டுகால கல்விப் பாரம்பரியம்',
    }),
    defineField({
      name: 'badgeEn',
      title: 'Page Badge (English)',
      type: 'string',
      group: 'header_vision_mission',
      initialValue: '123+ Years of Educational Legacy',
    }),
    defineField({
      name: 'heroTitleTa',
      title: 'About Page Title (Tamil - பிரதான தலைப்பு)',
      type: 'string',
      group: 'header_vision_mission',
      initialValue: 'பாடசாலை வரலாறு & விழுமியங்கள்',
    }),
    defineField({
      name: 'heroTitleEn',
      title: 'About Page Title (English)',
      type: 'string',
      group: 'header_vision_mission',
      initialValue: 'Our History, Vision & Values',
    }),
    defineField({
      name: 'heroSubtitleTa',
      title: 'About Page Subtitle (Tamil - உப தலைப்பு)',
      type: 'text',
      rows: 3,
      group: 'header_vision_mission',
      initialValue:
        '1903 ஆம் ஆண்டு கிராமத்தின் முன்னோடிகளால் விதைக்கப்பட்ட கல்வி விருட்சம், இன்று தலைமுறைகள் போற்றும் உன்னத கல்வி நிறுவனமாக மிளிர்கின்றது.',
    }),
    defineField({
      name: 'heroSubtitleEn',
      title: 'About Page Subtitle (English)',
      type: 'text',
      rows: 3,
      group: 'header_vision_mission',
      initialValue:
        'Sown in 1903 by visionary village founders, our school has blossomed across 123+ years into an accredited institution of academic distinction and moral integrity.',
    }),
    defineField({
      name: 'coverImage',
      title: 'About Page Hero Cover Image (முகப்புப் பின்னணிப் படம்)',
      type: 'image',
      group: 'header_vision_mission',
      options: { hotspot: true },
    }),

    // Vision
    defineField({
      name: 'visionHeadingTa',
      title: 'Vision Heading (Tamil - தொலைநோக்கு தலைப்பு)',
      type: 'string',
      group: 'header_vision_mission',
      initialValue: 'எமது தொலைநோக்கு (Vision)',
    }),
    defineField({
      name: 'visionHeadingEn',
      title: 'Vision Heading (English)',
      type: 'string',
      group: 'header_vision_mission',
      initialValue: 'Our Vision',
    }),
    defineField({
      name: 'visionStatementTa',
      title: 'Vision Statement (Tamil - தொலைநோக்கு உரை)',
      type: 'text',
      rows: 4,
      group: 'header_vision_mission',
      initialValue:
        'ஒழுக்கமும், விழுமியங்களும், தேசிய ஒருமைப்பாடும் நிறைந்த அறிவுசார் சமூகத்தை உருவாக்கி, எதிர்கால சவால்களை வெற்றிகொள்ளும் ஆற்றல்மிக்க குடிமக்களை உருவாக்குதல்.',
    }),
    defineField({
      name: 'visionStatementEn',
      title: 'Vision Statement (English)',
      type: 'text',
      rows: 4,
      group: 'header_vision_mission',
      initialValue:
        'To nurture a knowledgeable, morally upright, and culturally grounded society, empowering visionary leaders equipped to excel in the global era.',
    }),

    // Mission — strictly using பணிக்கூற்று
    defineField({
      name: 'missionHeadingTa',
      title: 'Mission Heading (Tamil - பணிக்கூற்று தலைப்பு)',
      type: 'string',
      group: 'header_vision_mission',
      description: 'உத்தியோகபூர்வ சொல்: எமது பணிக்கூற்று (Mission)',
      initialValue: 'எமது பணிக்கூற்று (Mission)',
    }),
    defineField({
      name: 'missionHeadingEn',
      title: 'Mission Heading (English)',
      type: 'string',
      group: 'header_vision_mission',
      initialValue: 'Our Mission',
    }),
    defineField({
      name: 'missionStatementTa',
      title: 'Mission Statement (Tamil - பணிக்கூற்று உரை)',
      type: 'text',
      rows: 4,
      group: 'header_vision_mission',
      description: 'பாடசாலையின் உத்தியோகபூர்வ பணிக்கூற்று (Zero Type 1C or 7.8 Acres)',
      initialValue:
        'சமத்துவமான கற்றல் சூழல், நவீன வசதிகள் மற்றும் அர்ப்பணிப்புமிக்க கற்பித்தல் ஊடாக, மாணவர்களின் முழுமையான ஆளுமை, படைப்பாற்றல் மற்றும் சமூகப் பொறுப்புணர்வை மேம்படுத்துதல்.',
    }),
    defineField({
      name: 'missionStatementEn',
      title: 'Mission Statement (English)',
      type: 'text',
      rows: 4,
      group: 'header_vision_mission',
      initialValue:
        'To foster holistic personal development, analytical thinking, and ethical responsibility through quality education, equitable opportunities, and dynamic community engagement.',
    }),

    // ══════════════════════════════════════════════════════════════════════════
    // TAB 2: Principal's Full Message
    // ══════════════════════════════════════════════════════════════════════════
    defineField({
      name: 'messageHeadingTa',
      title: 'Principal Section Heading (Tamil - தலைப்பு)',
      type: 'string',
      group: 'principal_full',
      initialValue: 'அதிபர் அவர்களின் விரிவான உரை',
    }),
    defineField({
      name: 'messageHeadingEn',
      title: 'Principal Section Heading (English)',
      type: 'string',
      group: 'principal_full',
      initialValue: "Principal's Detailed Message",
    }),
    defineField({
      name: 'messageQuoteTa',
      title: 'Highlighted Quote (Tamil - பொன்மொழி)',
      type: 'text',
      rows: 2,
      group: 'principal_full',
      initialValue:
        'கல்வி என்பது வெறும் ஏட்டுச் சுரைக்காய் அல்ல; அது மனிதனை மனிதனாக வாழப் பழக்கும் ஆன்மப் பயிற்சி.',
    }),
    defineField({
      name: 'messageQuoteEn',
      title: 'Highlighted Quote (English)',
      type: 'text',
      rows: 2,
      group: 'principal_full',
      initialValue:
        'Education is not merely the acquisition of facts, but the training of the mind to think and the character to serve.',
    }),
    defineField({
      name: 'fullMessageTa',
      title: 'Full Multi-Paragraph Message (Tamil - அதிபரின் விரிவான உரை)',
      type: 'text',
      rows: 8,
      group: 'principal_full',
      description: 'அதிபர் அவர்களின் முழு உரை (Strictly NO Type 1C or 7.8 Acres)',
      initialValue: `பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் 123+ ஆண்டுகால கல்விப் பயணமானது அயராத உழைப்பு, ஈடு இணையற்ற அர்ப்பணிப்பு, மற்றும் கிராமிய சமூக மேம்பாட்டுக்கான உன்னத வரலாற்றுப் பாதையாகும். 1903 ஆம் ஆண்டு திரு. மு. இளையதம்பி அவர்களாலும் ஊர்மக்களாலும் ஆரம்பிக்கப்பட்டு, 2003 இல் நூற்றாண்டு விழா கண்டு, இன்று தரம் 1 முதல் தரம் 13 வரை 22 வகுப்பறைகளுடன் கூடிய பூரண மகா வித்தியாலயமாக 451 மாணவர்கள் மற்றும் 37 ஆசிரியர்களுடன் கம்பீரமாக மிளிர்கின்றது.

«ஓது - உணர் - ஒழுகு» என்ற எமது தாரக மந்திரத்தின் வழியில் நின்று, சிறந்த கல்வியின் மூலம் சிரேஷ்டமான பிள்ளைகளையும், திறமையான மாணவர்களையும் அர்ப்பணிப்புடன் உருவாக்குவதே எமது இலட்சியமாகும். சாதாரண தர விஞ்ஞான ஆய்வுகூடம், கணினி அலகு (ICT Lab), நூலகம், அழகியல் அரங்கம் மற்றும் விசாலமான விளையாட்டு மைதானம் ஊடாக மாணவர்களின் பன்முகத் திறன்கள் வளர்க்கப்படுகின்றன. பெற்றோர், பழைய மாணவர்கள் (PPA) மற்றும் பாடசாலை அபிவிருத்தி சங்கத்திற்கு (SDS) எனது மனமார்ந்த நன்றிகள்.`,
    }),
    defineField({
      name: 'fullMessageEn',
      title: 'Full Multi-Paragraph Message (English)',
      type: 'text',
      rows: 8,
      group: 'principal_full',
      description: 'Principal full address in English (Strictly NO Type 1C or 7.8 Acres)',
      initialValue: `The 123+ year legacy of P/Udappu Tamil Maha Vidyalayam stands as an inspiring testament to perseverance, academic distinction, and dedicated community transformation. Founded in 1903 by visionary founder Mr. M. Ilayathambi and the elders of Udappu village, having celebrated our historic Centenary in 2003, our school today thrives as a comprehensive collegiate institution with 22 parallel classes from Grade 1 to Grade 13 (Arts & Commerce streams), 451 enrolled students, and 37 devoted faculty members.

Guided by our motto "Learn • Realize • Practice", our institutional objective is molding noble children and skilled students through excellence and quality in education. Supported by our Science Lab (O/L), Computer Unit (ICT Lab), Library, Aesthetics Studio, and spacious athletic sports grounds, we empower learners to achieve their highest aspirations. I express heartfelt appreciation to our parents, School Development Society (SDS), and Past Pupils' Association (PPA).`,
    }),
    defineField({
      name: 'principalNameOverrideTa',
      title: 'Principal Name Override (Tamil - Optional)',
      type: 'string',
      group: 'principal_full',
      description: 'வெற்றிடமாக விட்டால் முகப்புப் பக்க அதிபர் விபரம் தானாகவே பயன்படுத்தப்படும்.',
    }),
    defineField({
      name: 'principalNameOverrideEn',
      title: 'Principal Name Override (English - Optional)',
      type: 'string',
      group: 'principal_full',
      description: 'Leave blank to reuse Principal details from Home Page.',
    }),
    defineField({
      name: 'principalDesignationOverrideTa',
      title: 'Principal Designation Override (Tamil - Optional)',
      type: 'string',
      group: 'principal_full',
    }),
    defineField({
      name: 'principalDesignationOverrideEn',
      title: 'Principal Designation Override (English - Optional)',
      type: 'string',
      group: 'principal_full',
    }),
    defineField({
      name: 'principalPhotoOverride',
      title: 'Principal Portrait Photo Override (Optional)',
      type: 'image',
      group: 'principal_full',
      options: { hotspot: true },
      description: 'வெற்றிடமாக விட்டால் முகப்புப் பக்க அதிபர் படம் தானாகவே பயன்படுத்தப்படும்.',
    }),

    // ══════════════════════════════════════════════════════════════════════════
    // TAB 3: Guiding Pillars & School History (Add / Edit / Remove)
    // ══════════════════════════════════════════════════════════════════════════
    defineField({
      name: 'mottoPillars',
      title: 'Guiding Pillars of Character (தாரக மந்திர விழுமியங்கள்)',
      type: 'array',
      group: 'pillars_history',
      description: 'அடிப்படை 3 விழுமியங்கள் (ஓது, உணர், ஒழுகு) மற்றும் கூடுதல் நற்பண்பு அட்டைகள்',
      of: [
        {
          type: 'object',
          name: 'mottoPillar',
          title: 'Character Pillar Card',
          fields: [
            defineField({
              name: 'order',
              title: 'Pillar Number (எண் வரிசை)',
              type: 'string',
              description: 'எ.கா: 01, 02, 03',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'titleTa',
              title: 'Pillar Title (Tamil)',
              type: 'string',
              description: 'எ.கா: ஓது (Learn), உணர் (Realize), ஒழுகு (Practice)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'titleEn',
              title: 'Pillar Title (English)',
              type: 'string',
              description: 'e.g., Learn (Othu), Realize (Unar), Practice (Ozhugu)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'descriptionTa',
              title: 'Description (Tamil)',
              type: 'text',
              rows: 2,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'descriptionEn',
              title: 'Description (English)',
              type: 'text',
              rows: 2,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'icon',
              title: 'Icon (சின்னம்)',
              type: 'string',
              options: {
                list: [
                  { title: '📖 Book / Wisdom (ஓது / அறிவு)', value: 'bookOpen' },
                  { title: '👁️ Eye / Perception (உணர் / புரிதல்)', value: 'eye' },
                  { title: '🎯 Target / Action (ஒழுகு / ஒழுக்கம்)', value: 'target' },
                  { title: '✨ Sparkles / Excellence (சிறப்பு)', value: 'sparkles' },
                  { title: '🎖️ Award / Honor (விருது)', value: 'award' },
                  { title: '❤️ Heart / Integrity (மனிதநேயம்)', value: 'heart' },
                ],
              },
              initialValue: 'bookOpen',
            }),
          ],
          preview: {
            select: {
              title: 'titleTa',
              titleEn: 'titleEn',
              order: 'order',
            },
            prepare({ title, titleEn, order }) {
              return {
                title: `${order || ''} — ${title || titleEn || 'Pillar'}`,
                subtitle: titleEn || '',
              };
            },
          },
        },
      ],
    }),

    defineField({
      name: 'milestones',
      title: 'Historical Milestones Timeline (வரலாற்றுப் பாதை)',
      type: 'array',
      group: 'pillars_history',
      description: 'பாடசாலையின் 123+ ஆண்டுகால வரலாற்று மைல்கற்கள் (சேர்க்க / திருத்த / நீக்கலாம்)',
      of: [
        {
          type: 'object',
          name: 'milestone',
          title: 'Historical Milestone',
          fields: [
            defineField({
              name: 'year',
              title: 'Year (ஆண்டு / வருடம்)',
              type: 'string',
              description: 'எ.கா: 1903, 1950, 1985, 2003, 2026',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'titleTa',
              title: 'Milestone Title (Tamil)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'titleEn',
              title: 'Milestone Title (English)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'descriptionTa',
              title: 'Milestone Description (Tamil)',
              type: 'text',
              rows: 3,
              description: 'வரலாற்று விபரம் (Strictly NO Type 1C or 7.8 Acres)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'descriptionEn',
              title: 'Milestone Description (English)',
              type: 'text',
              rows: 3,
              description: 'Historical context in English (Strictly NO Type 1C or 7.8 Acres)',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              year: 'year',
              titleTa: 'titleTa',
              titleEn: 'titleEn',
            },
            prepare({ year, titleTa, titleEn }) {
              return {
                title: `[${year || 'Year'}] ${titleTa || titleEn || 'Milestone'}`,
                subtitle: titleEn || '',
              };
            },
          },
        },
      ],
    }),

    // ══════════════════════════════════════════════════════════════════════════
    // TAB 4: Official Registry Cards & School Anthem (கல்லூரி கீதம்)
    // ══════════════════════════════════════════════════════════════════════════
    defineField({
      name: 'registryCards',
      title: 'Institutional Registry & Administration Cards (பதிவு & நிர்வாகத் தரவுகள்)',
      type: 'array',
      group: 'registry_anthem',
      description: 'பாடசாலை பதிவு மற்றும் நிருவாக கட்டமைப்பு அட்டைகள் (Strictly NO Type 1C or 7.8 Acres)',
      of: [
        {
          type: 'object',
          name: 'registryCard',
          title: 'Registry Card',
          fields: [
            defineField({
              name: 'titleTa',
              title: 'Card Title (Tamil)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'titleEn',
              title: 'Card Title (English)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'subtitleTa',
              title: 'Subtitle / Authority (Tamil)',
              type: 'string',
            }),
            defineField({
              name: 'subtitleEn',
              title: 'Subtitle / Authority (English)',
              type: 'string',
            }),
            defineField({
              name: 'icon',
              title: 'Icon (சின்னம்)',
              type: 'string',
              options: {
                list: [
                  { title: '📄 File / Credentials (பதிவு)', value: 'fileText' },
                  { title: '🏛️ Building / Hierarchy (நிர்வாகம்)', value: 'building' },
                  { title: '📍 Map Pin / Location (அமைவிடம்)', value: 'mapPin' },
                  { title: '✨ Sparkles / Founder (நிறுவனர்)', value: 'sparkles' },
                  { title: '🛡️ Shield / Faculty (ஆளணி)', value: 'shield' },
                  { title: '🧭 Compass / Contacts (தொடர்பு)', value: 'compass' },
                ],
              },
              initialValue: 'fileText',
            }),
            defineField({
              name: 'rows',
              title: 'Key-Value Rows (விபர வரிகள்)',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'registryRow',
                  title: 'Row',
                  fields: [
                    defineField({
                      name: 'labelTa',
                      title: 'Label (Tamil)',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'labelEn',
                      title: 'Label (English)',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'valueTa',
                      title: 'Value (Tamil)',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: 'valueEn',
                      title: 'Value (English)',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    }),
                  ],
                  preview: {
                    select: {
                      labelTa: 'labelTa',
                      valueTa: 'valueTa',
                    },
                    prepare({ labelTa, valueTa }) {
                      return {
                        title: `${labelTa || 'Label'}: ${valueTa || 'Value'}`,
                      };
                    },
                  },
                },
              ],
            }),
          ],
          preview: {
            select: {
              titleTa: 'titleTa',
              titleEn: 'titleEn',
              icon: 'icon',
            },
            prepare({ titleTa, titleEn, icon }) {
              return {
                title: titleTa || titleEn || 'Registry Card',
                subtitle: `Icon: ${icon || 'default'}`,
              };
            },
          },
        },
      ],
    }),

    // School Anthem (கல்லூரி கீதம்)
    defineField({
      name: 'anthemTitleTa',
      title: 'Anthem Title (Tamil - கீதத் தலைப்பு)',
      type: 'string',
      group: 'registry_anthem',
      initialValue: 'பாடசாலைக் கல்லூரி கீதம்',
    }),
    defineField({
      name: 'anthemTitleEn',
      title: 'Anthem Title (English)',
      type: 'string',
      group: 'registry_anthem',
      initialValue: 'Official College Anthem',
    }),
    defineField({
      name: 'anthemSubtitleTa',
      title: 'Anthem Subtitle (Tamil)',
      type: 'string',
      group: 'registry_anthem',
      initialValue: '1903 முதல் ஒலிக்கும் பெருமைமிகு பாடசாலை கீதம்',
    }),
    defineField({
      name: 'anthemSubtitleEn',
      title: 'Anthem Subtitle (English)',
      type: 'string',
      group: 'registry_anthem',
      initialValue: 'Resonating with pride and scholastic reverence since 1903',
    }),
    defineField({
      name: 'anthemAuthorTa',
      title: 'Lyricist / Credit (Tamil)',
      type: 'string',
      group: 'registry_anthem',
      initialValue: 'இயற்றியவர்: நல்லை நகர் ஆறுமுக நாவலர் மரபு / பாடசாலை கீதக் குழு',
    }),
    defineField({
      name: 'anthemAuthorEn',
      title: 'Lyricist / Credit (English)',
      type: 'string',
      group: 'registry_anthem',
      initialValue: 'School Anthem Committee & Classical Scholars of Udappu',
    }),
    defineField({
      name: 'lyricsTa',
      title: 'Tamil Anthem Lyrics (பாடசாலை கீத வரிகள்)',
      type: 'text',
      rows: 10,
      group: 'registry_anthem',
      description: 'முழுமையான தமிழ் கீத வரிகள் (ஒவ்வொரு பந்தியையும் தனித்தனி வரியாக இடவும்)',
    }),
    defineField({
      name: 'lyricsEn',
      title: 'Phonetic Lyrics (ஆங்கில உச்சரிப்பு வரிகள்)',
      type: 'text',
      rows: 10,
      group: 'registry_anthem',
      description: 'English phonetic transliteration for diaspora and global readers',
    }),
    defineField({
      name: 'summaryTa',
      title: 'Poetic Essence & Meaning (Tamil - கீதத்தின் தாற்பரியம்)',
      type: 'text',
      rows: 4,
      group: 'registry_anthem',
    }),
    defineField({
      name: 'summaryEn',
      title: 'Poetic Essence & Meaning (English)',
      type: 'text',
      rows: 4,
      group: 'registry_anthem',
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
        title: title || 'About Us Page (எம்மைப் பற்றி)',
        subtitle: subtitle || 'Our History, Vision & Values',
        media,
      };
    },
  },
});
