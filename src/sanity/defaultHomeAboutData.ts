export interface StatCardItem {
  value: string;
  labelTa: string;
  labelEn: string;
  subtextTa: string;
  subtextEn: string;
  icon: string;
}

export interface OfficeHoursItem {
  dayTa: string;
  dayEn: string;
  hoursTa: string;
  hoursEn: string;
  isClosed?: boolean;
}

export interface HomePageData {
  heroBadgeTa: string;
  heroBadgeEn: string;
  heroTitleTa: string;
  heroTitleEn: string;
  heroSubtitleTa: string;
  heroSubtitleEn: string;
  mottoTa: string;
  mottoEn: string;
  heroCoverImage?: string;
  photos?: string[];
  heroCtaPrimaryLabelTa: string;
  heroCtaPrimaryLabelEn: string;
  heroCtaPrimaryUrl: string;
  heroCtaSecondaryLabelTa: string;
  heroCtaSecondaryLabelEn: string;
  heroCtaSecondaryUrl: string;

  // Admissions Banner
  admissionsEnabled: boolean;
  admissionsBadgeTa: string;
  admissionsBadgeEn: string;
  admissionsTitleTa: string;
  admissionsTitleEn: string;
  admissionsDescriptionTa: string;
  admissionsDescriptionEn: string;
  admissionsButtonLabelTa: string;
  admissionsButtonLabelEn: string;
  admissionsFileUrl?: string;
  admissionsUrl: string;

  // Stat Cards
  statCards: StatCardItem[];

  // Principal Message Card
  principalBadgeTa: string;
  principalBadgeEn: string;
  principalHeadingTa: string;
  principalHeadingEn: string;
  principalQuoteTa: string;
  principalQuoteEn: string;
  principalMessageTa: string;
  principalMessageEn: string;
  principalNameTa: string;
  principalNameEn: string;
  principalDesignationTa: string;
  principalDesignationEn: string;
  principalPhoto?: string;
  principalCtaLabelTa: string;
  principalCtaLabelEn: string;

  // School Contact & Info
  schoolNameTa: string;
  schoolNameEn: string;
  addressTa: string;
  addressEn: string;
  phone: string;
  email: string;
  censusNo: string;
  schoolId: string;
  foundedYear: number;
  urgentTickerTa: string;
  urgentTickerEn: string;
  officeHoursRows: OfficeHoursItem[];
}

export interface MottoPillarItem {
  order: string;
  titleTa: string;
  titleEn: string;
  descriptionTa: string;
  descriptionEn: string;
  icon: string;
}

export interface MilestoneItem {
  year: string;
  titleTa: string;
  titleEn: string;
  descriptionTa: string;
  descriptionEn: string;
}

export interface RegistryRowItem {
  labelTa: string;
  labelEn: string;
  valueTa: string;
  valueEn: string;
}

export interface RegistryCardItem {
  titleTa: string;
  titleEn: string;
  subtitleTa?: string;
  subtitleEn?: string;
  icon: string;
  rows: RegistryRowItem[];
}

export interface AboutPageData {
  badgeTa: string;
  badgeEn: string;
  heroTitleTa: string;
  heroTitleEn: string;
  heroSubtitleTa: string;
  heroSubtitleEn: string;
  coverImage?: string;

  // Vision
  visionHeadingTa: string;
  visionHeadingEn: string;
  visionStatementTa: string;
  visionStatementEn: string;

  // Mission (strictly பணிக்கூற்று)
  missionHeadingTa: string;
  missionHeadingEn: string;
  missionStatementTa: string;
  missionStatementEn: string;

  // Principal Message
  messageHeadingTa: string;
  messageHeadingEn: string;
  messageQuoteTa: string;
  messageQuoteEn: string;
  fullMessageTa: string;
  fullMessageEn: string;
  principalNameOverrideTa?: string;
  principalNameOverrideEn?: string;
  principalDesignationOverrideTa?: string;
  principalDesignationOverrideEn?: string;
  principalPhotoOverride?: string;

  // Repeatable Cards
  mottoPillars: MottoPillarItem[];
  milestones: MilestoneItem[];
  registryCards: RegistryCardItem[];

  // School Anthem
  anthemTitleTa: string;
  anthemTitleEn: string;
  anthemSubtitleTa: string;
  anthemSubtitleEn: string;
  anthemAuthorTa: string;
  anthemAuthorEn: string;
  lyricsTa: string;
  lyricsEn: string;
  summaryTa: string;
  summaryEn: string;
}

export const DEFAULT_HOME_PAGE_DATA: HomePageData = {
  heroBadgeTa: '123+ ஆண்டுகால கல்விப் பாரம்பரியம்',
  heroBadgeEn: '123+ Years of Educational Legacy',
  heroTitleTa: 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்',
  heroTitleEn: 'P/Udappu Tamil Maha Vidyalayam',
  heroSubtitleTa:
    '1903 முதல் 123+ ஆண்டுகால வரலாற்றுப் புகழ்பெற்ற கல்வி நிறுவனம். ஒழுக்கம், அறிவு மற்றும் தலைமைத்துவப் பண்புகளுடன் எதிர்கால சந்ததியை உருவாக்குகின்றோம்.',
  heroSubtitleEn:
    'A distinguished collegiate institution since 1903. Inspiring academic excellence, cultural values, and enlightened leadership for 123+ proud years.',
  mottoTa: 'ஓது - உணர் - ஒழுகு',
  mottoEn: 'Learn • Realize • Practice',
  heroCoverImage: '/hero-entrance.png',
  photos: ['/hero-entrance.png'],
  heroCtaPrimaryLabelTa: 'அறிவித்தல்கள்',
  heroCtaPrimaryLabelEn: 'School Notices',
  heroCtaPrimaryUrl: '#notices-section',
  heroCtaSecondaryLabelTa: 'எம்மைப் பற்றி',
  heroCtaSecondaryLabelEn: 'Explore School',
  heroCtaSecondaryUrl: '/about',

  // Admissions
  admissionsEnabled: true,
  admissionsBadgeTa: 'மாணவர் சேர்க்கை 2026 ஆரம்பம்',
  admissionsBadgeEn: 'Admissions Open 2026',
  admissionsTitleTa: 'தரம் 1 மாணவர் சேர்க்கை விண்ணப்பப் படிவம்',
  admissionsTitleEn: 'Grade 1 Student Admission Application Form',
  admissionsDescriptionTa:
    '2026 ஆம் கல்வியாண்டுக்கான தரம் 1 சேர்க்கை விண்ணப்பப் படிவத்தினை பதிவிறக்கம் செய்து பூர்த்தி செய்து பாடசாலை அலுவலகத்தில் சமர்ப்பிக்கவும்.',
  admissionsDescriptionEn:
    'Download the official Grade 1 admission application PDF, complete the required details, and submit it to the school office.',
  admissionsButtonLabelTa: 'விண்ணப்பப் படிவத்தைப் பதிவிறக்குக (PDF)',
  admissionsButtonLabelEn: 'Download Application (PDF)',
  admissionsFileUrl: '/grade1-application.pdf',
  admissionsUrl: '/grade1-application.pdf',

  // Stat Cards (Add / Edit / Remove)
  statCards: [
    {
      value: '123+',
      labelTa: 'கல்விப் பாரம்பரியம்',
      labelEn: 'Years of Excellence',
      subtextTa: '1903 முதல் கல்விப் பணி',
      subtextEn: 'Since 1903 Foundation',
      icon: 'calendar',
    },
    {
      value: '451+',
      labelTa: 'மாணவர் சமூகம்',
      labelEn: 'Enrolled Students',
      subtextTa: 'தரம் 1–13 (22 வகுப்பறைகள்)',
      subtextEn: 'Grades 1–13 (22 Classes)',
      icon: 'users',
    },
    {
      value: '37',
      labelTa: 'ஆசிரியர் குழாம்',
      labelEn: 'Devoted Faculty',
      subtextTa: 'இலங்கை அதிபர் & ஆசிரியர் சேவை',
      subtextEn: 'SLPS & SLTS Permanent Staff',
      icon: 'graduationCap',
    },
    {
      value: '89%',
      labelTa: 'பல்கலைக்கழக பிரவேசம்',
      labelEn: 'University Entrance Rate',
      subtextTa: 'கலை & வர்த்தக பிரிவுகள்',
      subtextEn: 'Arts & Commerce Streams',
      icon: 'trophy',
    },
  ],

  // Principal Message Card
  principalBadgeTa: 'அதிபர் செய்தி',
  principalBadgeEn: 'LEADERSHIP MESSAGE',
  principalHeadingTa: 'அதிபர் அவர்களின் வரவேற்புரை',
  principalHeadingEn: 'Message from the Principal',
  principalQuoteTa: 'ஒழுக்கமும் கல்வியுமே எமது மாணவர்களை ஒளிரச் செய்யும் நற்பண்புகள்.',
  principalQuoteEn:
    'Discipline and knowledge are the enduring virtues that illuminate our students’ future.',
  principalMessageTa:
    'பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் இணையத்தளத்திற்கு உங்களை அன்புடன் வரவேற்கின்றோம். 1903 ஆம் ஆண்டு ஸ்தாபிக்கப்பட்ட எமது பாடசாலை, 123 ஆண்டுகளுக்கும் மேலாக கிராமிய சமூகத்தின் கல்வி, கலாசாரம் மற்றும் மனிதநேய விழுமியங்களை வளர்த்து வருகின்றது. கல்வியில் சிறந்து விளங்கும் மாணவர்களை மட்டுமல்லாது, சிறந்த ஒழுக்கமும் சமூக அக்கறையும் கொண்ட நற்பிரஜைகளை உருவாக்குவதே எமது தலையாய பணியாகும்.',
  principalMessageEn:
    'A warm welcome to the official digital portal of P/Udappu Tamil Maha Vidyalayam. Established in 1903, our school has served as a beacon of learning, cultural pride, and academic advancement for over 123 years. Beyond textbook curriculum, our mission is empowering resilient, empathetic, and accomplished young citizens grounded in integrity.',
  principalNameTa: 'திரு. பூ. சுகந்தன்',
  principalNameEn: 'Mr. Poo. Suganthan',
  principalDesignationTa: 'அதிபர் (இலங்கை அதிபர் சேவை - SLPS III)',
  principalDesignationEn: 'Principal (SLPS III)',
  principalPhoto: '',
  principalCtaLabelTa: 'முழு உரையையும் வாசிக்க',
  principalCtaLabelEn: 'Read Full Message',

  // Contact Info
  schoolNameTa: 'பு/உடப்பு தமிழ் மகா வித்தியாலயம்',
  schoolNameEn: 'P/Udappu Tamil Maha Vidyalayam',
  addressTa: 'பிரதான வீதி, உடப்பு-03, சிலாபம் 61004, புத்தளம்',
  addressEn: 'Main Street, Udappu-03, Chilaw 61004, Puttalam, Sri Lanka',
  phone: '032-2258658',
  email: 'udapputmv@gmail.com',
  censusNo: '18136',
  schoolId: '85323',
  foundedYear: 1903,
  urgentTickerTa: '2026 ஆம் கல்வியாண்டுக்கான தரம் 1 மாணவர் சேர்க்கை ஆரம்பமாகியுள்ளது!',
  urgentTickerEn: 'Grade 1 Student Admissions for the 2026 Academic Year are Now Open!',
  officeHoursRows: [
    {
      dayTa: 'திங்கள் - வெள்ளி:',
      dayEn: 'Monday - Friday:',
      hoursTa: '7:30 AM - 1:30 PM',
      hoursEn: '7:30 AM - 1:30 PM',
      isClosed: false,
    },
    {
      dayTa: 'பெற்றோர் சந்திப்பு நேரம்:',
      dayEn: 'Parent Visiting Hours:',
      hoursTa: '8:30 AM - 12:30 PM',
      hoursEn: '8:30 AM - 12:30 PM',
      isClosed: false,
    },
    {
      dayTa: 'சனி, ஞாயிறு & விடுமுறை:',
      dayEn: 'Weekends & Holidays:',
      hoursTa: 'விடுமுறை',
      hoursEn: 'Closed',
      isClosed: true,
    },
  ],
};

export const DEFAULT_ABOUT_PAGE_DATA: AboutPageData = {
  badgeTa: '123+ ஆண்டுகால கல்விப் பாரம்பரியம்',
  badgeEn: '123+ Years of Educational Legacy',
  heroTitleTa: 'பாடசாலை வரலாறு & விழுமியங்கள்',
  heroTitleEn: 'Our History, Vision & Values',
  heroSubtitleTa:
    '1903 ஆம் ஆண்டு கிராமத்தின் முன்னோடிகளால் விதைக்கப்பட்ட கல்வி விருட்சம், இன்று தலைமுறைகள் போற்றும் உன்னத கல்வி நிறுவனமாக மிளிர்கின்றது.',
  heroSubtitleEn:
    'Sown in 1903 by visionary village founders, our school has blossomed across 123+ years into an accredited institution of academic distinction and moral integrity.',
  coverImage:
    'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1920&q=80',

  // Vision
  visionHeadingTa: 'எமது தொலைநோக்கு (Vision)',
  visionHeadingEn: 'Our Vision',
  visionStatementTa:
    'சிறந்த கல்வியின் மூலம் சிரேஷ்டமான பிள்ளை, தரமான கல்வி, திறமையான மாணவன் என்ற உயரிய வழியில் அறிவுசார் சமுதாயத்தை உருவாக்குதல்.',
  visionStatementEn:
    'Molding noble children and skilled students through excellence and quality in education.',

  // Mission (strictly பணிக்கூற்று)
  missionHeadingTa: 'எமது பணிக்கூற்று (Mission)',
  missionHeadingEn: 'Our Mission',
  missionStatementTa:
    'நவீன கல்வி உத்திகள், விழுமியக் கல்வி மற்றும் சமத்துவமான வாய்ப்புகள் மூலம் எதிர்கால சவால்களுக்கு முகம் கொடுக்கக்கூடிய முன்னேற்றகரமான ஒரு சமூகத்தை அர்ப்பணிப்புடன் உருவாக்குதல்.',
  missionStatementEn:
    'Dedicated to building a progressive society capable of meeting future challenges through modern educational strategies and value-based development.',

  // Principal Full Message
  messageHeadingTa: 'அதிபர் அவர்களின் விரிவான உரை',
  messageHeadingEn: "Principal's Detailed Message",
  messageQuoteTa: 'ஒழுக்கமும் கல்வியுமே எமது மாணவர்களை ஒளிரச் செய்யும் நற்பண்புகள்.',
  messageQuoteEn:
    'Discipline and knowledge are the enduring virtues that illuminate our students’ future.',
  fullMessageTa: `பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் 123+ ஆண்டுகால கல்விப் பயணமானது அயராத உழைப்பு, ஈடு இணையற்ற அர்ப்பணிப்பு, மற்றும் கிராமிய சமூக மேம்பாட்டுக்கான உன்னத வரலாற்றுப் பாதையாகும். 1903 ஆம் ஆண்டு திரு. மு. இளையதம்பி அவர்களாலும் ஊர்மக்களாலும் ஆரம்பிக்கப்பட்டு, 2003 இல் நூற்றாண்டு விழா கண்டு, இன்று தரம் 1 முதல் தரம் 13 வரை 22 வகுப்பறைகளுடன் கூடிய பூரண மகா வித்தியாலயமாக 451 மாணவர்கள் மற்றும் 37 ஆசிரியர்களுடன் கம்பீரமாக மிளிர்கின்றது.

«ஓது - உணர் - ஒழுகு» என்ற எமது தாரக மந்திரத்தின் வழியில் நின்று, சிறந்த கல்வியின் மூலம் சிரேஷ்டமான பிள்ளைகளையும், திறமையான மாணவர்களையும் அர்ப்பணிப்புடன் உருவாக்குவதே எமது இலட்சியமாகும். சாதாரண தர விஞ்ஞான ஆய்வுகூடம், கணினி அலகு (ICT Lab), நூலகம், அழகியல் அரங்கம் மற்றும் விசாலமான விளையாட்டு மைதானம் ஊடாக மாணவர்களின் பன்முகத் திறன்கள் வளர்க்கப்படுகின்றன. பெற்றோர், பழைய மாணவர்கள் (PPA) மற்றும் பாடசாலை அபிவிருத்தி சங்கத்திற்கு (SDS) எனது மனமார்ந்த நன்றிகள்.`,
  fullMessageEn: `The 123+ year legacy of P/Udappu Tamil Maha Vidyalayam stands as an inspiring testament to perseverance, academic distinction, and dedicated community transformation. Founded in 1903 by visionary founder Mr. M. Ilayathambi and the elders of Udappu village, having celebrated our historic Centenary in 2003, our school today thrives as a comprehensive collegiate institution with 22 parallel classes from Grade 1 to Grade 13 (Arts & Commerce streams), 451 enrolled students, and 37 devoted faculty members.

Guided by our motto "Learn • Realize • Practice", our institutional objective is molding noble children and skilled students through excellence and quality in education. Supported by our Science Lab (O/L), Computer Unit (ICT Lab), Library, Aesthetics Studio, and spacious athletic sports grounds, we empower learners to achieve their highest aspirations. I express heartfelt appreciation to our parents, School Development Society (SDS), and Past Pupils' Association (PPA).`,

  // Motto Pillars (Add / Edit / Remove)
  mottoPillars: [
    {
      order: '01',
      titleTa: 'ஓது (Learn)',
      titleEn: 'Learn • Pursuit of Knowledge',
      descriptionTa: 'தொடர்ச்சியான அறிவுத் தேடலும் கற்றலும்.',
      descriptionEn: 'Continuous learning and intellectual growth.',
      icon: 'bookOpen',
    },
    {
      order: '02',
      titleTa: 'உணர் (Realize)',
      titleEn: 'Realize • Moral Conscience',
      descriptionTa: 'அறநெறி, விழுமியங்கள் மற்றும் சுய விழிப்புணர்வை உணர்தல்.',
      descriptionEn: 'Awakening self-awareness, character, and ethical values.',
      icon: 'eye',
    },
    {
      order: '03',
      titleTa: 'ஒழுகு (Practice)',
      titleEn: 'Practice • Noble Conduct',
      descriptionTa: 'கற்ற நற்பண்புகளை வாழ்க்கையில் நடைமுறைப்படுத்துதல்.',
      descriptionEn: 'Practicing learned wisdom and virtue in daily life.',
      icon: 'target',
    },
  ],

  // Milestones (Add / Edit / Remove)
  milestones: [
    {
      year: '1903',
      titleTa: 'பாடசாலை ஸ்தாபிதம்',
      titleEn: 'Foundation of the School',
      descriptionTa:
        'திரு. மு. இளையதம்பி (முதலாவது அதிபர்) அவர்களின் அர்ப்பணிப்புடன் உடப்பு கிராமத்து மக்களின் ஒத்துழைப்பினால் ஆரம்பப் பாடசாலையாக உடப்பு கிராமத்தில் உதயமாகியது.',
      descriptionEn:
        'Founded by Mr. M. Ilayathambi (First Principal) together with the village community of Udappu as a pioneering elementary school.',
    },
    {
      year: '1968',
      titleTa: 'தமிழ் மகா வித்தியாலயமாக தரமுயர்வு',
      titleEn: 'Elevated to Tamil Maha Vidyalayam',
      descriptionTa:
        'மாணவர் எண்ணிக்கை அதிகரித்து, க.பொ.த. சாதாரண தரம் மற்றும் உயர்தர கலை, வர்த்தகப் பிரிவுகளுடன் கூடிய பூரண மகா வித்தியாலயமாக பரிணமித்தது.',
      descriptionEn:
        'Upgraded to a comprehensive collegiate Tamil Maha Vidyalayam, introducing secondary education alongside G.C.E. A/L Arts and Commerce streams.',
    },
    {
      year: '2003',
      titleTa: 'நூற்றாண்டு விழா (Centenary Jubilee)',
      titleEn: '100th Year Centenary Jubilee',
      descriptionTa:
        '100 ஆண்டுகால கல்விப் பணியைக் கொண்டாடும் நூற்றாண்டு விழா கிராம மக்களின் பேராதரவுடன் விமரிசையாகக் கொண்டாடப்பட்டு நூற்றாண்டு நினைவுத் தூபி நிறுவப்பட்டது.',
      descriptionEn:
        'Celebrated the historic 100th Year Centenary Jubilee (1903–2003) marking a century of educational enlightenment in Udappu.',
    },
    {
      year: '2026',
      titleTa: '123+ ஆண்டுகால வளர்ச்சி & நவீன வளாகம்',
      titleEn: '123+ Years of Legacy & Modern Campus',
      descriptionTa:
        'விசாலமான வளாகத்தில் 22 இணை வகுப்பறைகள், 451 மாணவர்கள், 37 நிரந்தர ஆசிரியர்கள், அபிவிருத்தி உத்தியோகத்தர், பயிற்றுவிப்பாளர், சுறுசுறுப்பான பாடசாலை அபிவிருத்தி சங்கம் (SDS) மற்றும் பழைய மாணவர் சங்கம் (PPA) என்பவற்றுடன் கம்பீரமாக இயங்குகின்றது.',
      descriptionEn:
        'A vibrant collegiate institution with 22 parallel classes from Grade 1 to 13 (Arts & Commerce streams), 451 students, 37 faculty members, Development Officer, Sports Coach, active SDS, and PPA.',
    },
  ],

  // Registry Cards (Add / Edit / Remove)
  registryCards: [
    {
      titleTa: 'அரச பதிவு இலக்கங்கள்',
      titleEn: 'Government Registry IDs',
      subtitleTa: 'கல்வி அமைச்சு பதிவு',
      subtitleEn: 'Ministry of Education Credentials',
      icon: 'fileText',
      rows: [
        {
          labelTa: 'கணக்கெடுப்பு இலக்கம் (Census No):',
          labelEn: 'Census No:',
          valueTa: '18136',
          valueEn: '18136',
        },
        {
          labelTa: 'பாடசாலை இலக்கம் (School ID):',
          labelEn: 'School ID:',
          valueTa: '85323',
          valueEn: '85323',
        },
        {
          labelTa: 'பாடசாலை வகை:',
          labelEn: 'School Level:',
          valueTa: 'தரம் 1 முதல் 13 வரையான மகா வித்தியாலயம்',
          valueEn: 'Collegiate School (Grades 1–13)',
        },
        {
          labelTa: 'வளாக வசதிகள்:',
          labelEn: 'Campus Amenities:',
          valueTa: 'நவீன வகுப்பறைகள் & விளையாட்டு மைதானம்',
          valueEn: 'Modern Classrooms & Athletic Grounds',
        },
      ],
    },
    {
      titleTa: 'கல்வி நிருவாகப் பிரிவு',
      titleEn: 'Educational Administration',
      subtitleTa: 'வலய & மாகாண கட்டமைப்பு',
      subtitleEn: 'Zonal & Provincial Hierarchy',
      icon: 'building',
      rows: [
        {
          labelTa: 'கல்விக் கோட்டம்:',
          labelEn: 'Division:',
          valueTa: 'புத்தளம் தெற்கு கோட்டம்',
          valueEn: 'Puttalam South Division',
        },
        {
          labelTa: 'கல்வி வலயம்:',
          labelEn: 'Education Zone:',
          valueTa: 'புத்தளம் கல்வி வலயம்',
          valueEn: 'Puttalam Education Zone',
        },
        {
          labelTa: 'மாகாணம்:',
          labelEn: 'Province:',
          valueTa: 'வடமேல் மாகாணம்',
          valueEn: 'North Western Province',
        },
      ],
    },
    {
      titleTa: 'பிரதேச செயலகம் & கிராமம்',
      titleEn: 'Divisional Secretariat & GN',
      subtitleTa: 'உள்ளூராட்சி எல்லை',
      subtitleEn: 'Local Administration Boundaries',
      icon: 'mapPin',
      rows: [
        {
          labelTa: 'பிரதேச செயலகம்:',
          labelEn: 'Divisional Secretariat:',
          valueTa: 'முந்தல் பிரதேச செயலகம்',
          valueEn: 'Mundel Divisional Secretariat',
        },
        {
          labelTa: 'கிராம அலுவலர் பிரிவு:',
          labelEn: 'GN Division:',
          valueTa: '594, உடப்பு',
          valueEn: '594, Udappu',
        },
        {
          labelTa: 'அஞ்சல் முகவரி:',
          labelEn: 'Campus Address:',
          valueTa: 'பிரதான வீதி, உடப்பு 61004, புத்தளம்',
          valueEn: 'Main Street, Udappu 61004, Puttalam',
        },
      ],
    },
    {
      titleTa: 'நிறுவனர் & ஸ்தாபக ஆண்டு',
      titleEn: 'Founder & Foundation (1903)',
      subtitleTa: '123+ ஆண்டுகால வரலாறு',
      subtitleEn: '123+ Years of Enduring Heritage',
      icon: 'sparkles',
      rows: [
        {
          labelTa: 'நிறுவனர் & முதல் அதிபர்:',
          labelEn: 'Founder & 1st Principal:',
          valueTa: 'திரு. மு. இளையதம்பி மற்றும் ஊர்மக்கள்',
          valueEn: 'Mr. M. Ilayathambi & Village Community',
        },
        {
          labelTa: 'நூற்றாண்டு விழா (Centenary):',
          labelEn: 'Centenary Celebrated:',
          valueTa: '2003 ஆம் ஆண்டு (100th Jubilee)',
          valueEn: 'Year 2003 (100th Jubilee)',
        },
      ],
    },
    {
      titleTa: 'தற்போதைய அதிபர் & ஆளணி',
      titleEn: 'Principal & Faculty',
      subtitleTa: 'நிர்வாக தலைமைத்துவம்',
      subtitleEn: 'Administrative Leadership',
      icon: 'shield',
      rows: [
        {
          labelTa: 'தற்போதைய அதிபர்:',
          labelEn: 'Current Principal:',
          valueTa: 'திரு. பூ. சுகந்தன் (இலங்கை அதிபர் சேவை III)',
          valueEn: 'Mr. Poo. Suganthan (SLPS III)',
        },
        {
          labelTa: 'ஆசிரியர் குழாம்:',
          labelEn: 'Permanent Faculty:',
          valueTa: '37 (இ.அ.சே & இ.ஆ.சே)',
          valueEn: '37 (SLPS & SLTS Qualified Staff)',
        },
        {
          labelTa: 'மாணவர் எண்ணிக்கை:',
          labelEn: 'Enrolled Students:',
          valueTa: '451 (22 வகுப்பறைகள்)',
          valueEn: '451 (22 Parallel Classes)',
        },
      ],
    },
    {
      titleTa: 'தொடர்பாடல் வழிகள்',
      titleEn: 'Official School Contacts',
      subtitleTa: 'நேரடித் தொடர்புகள்',
      subtitleEn: 'Direct School Inquiries',
      icon: 'compass',
      rows: [
        {
          labelTa: 'தொலைபேசி:',
          labelEn: 'Telephone:',
          valueTa: '032-2258658',
          valueEn: '032-2258658',
        },
        {
          labelTa: 'மின்னஞ்சல்:',
          labelEn: 'Official Email:',
          valueTa: 'udapputmv@gmail.com',
          valueEn: 'udapputmv@gmail.com',
        },
        {
          labelTa: 'அலுவலக நேரம்:',
          labelEn: 'Working Hours:',
          valueTa: 'திங்கள்–வெள்ளி: மு.ப 7:30 – பி.ப 1:30',
          valueEn: 'Mon–Fri: 7:30 AM – 1:30 PM',
        },
      ],
    },
  ],

  // Anthem
  anthemTitleTa: 'பாடசாலைக் கல்லூரி கீதம்',
  anthemTitleEn: 'Official School Anthem',
  anthemSubtitleTa: '1903 முதல் ஒலிக்கும் பெருமைமிகு பாடசாலை கீதம்',
  anthemSubtitleEn: 'Resonating with pride and scholastic reverence since 1903',
  anthemAuthorTa: 'பாடல் வரிகள்: தெய்வத் திரு. பெரி. சோமாஸ்கந்தர் (முன்னாள் அதிபர்)',
  anthemAuthorEn: 'Lyrics by: Late Mr. Peri. Somaskandar (Former Principal)',
  lyricsTa: `உயிர் உடல் பொருள் என உலவிடும் தாயே
உனை நாம் வணங்குகின்றோம்
உண்மை அன்பும் உள நிறைப் பண்பும்
கொண்டுனை வாழ்த்துகின்றோம்
உவந்தே எம்மைக் காத்திடுவாயே வணங்கி நாம் வாழ்த்துகின்றோம்

வாரீர் மங்கை வளம் பெறவே
வளர்சீர் உடப்பு நகரினிலே
காரிருள் ஓட்டிட நீ யெழுந்தாய்
கல்வி ஒளிச்சுடர் வீசி நின்றாய்
தமிழ் மகா வித்தியாலயம் எனும் நாமம்
தன்னொளி சூடி நின்றாய்
உண்மை அன்பும் உள நிறைப் பண்பும்
கொண்டுனை வாழ்த்துகின்றோம்
உவந்தே எம்மைக் காத்திடுவாயே வணங்கி
நாம் வாழ்த்துகின்றோம்

அமிழ்தான் தமிழ் மொழி தாயாகும்
ஆங்கிலம் சிங்களம் மொழியோடும்
அறிவியல் கலையியல் பொருளியலும்
அமைவுறக் கற்றுப் பயன் பெறுவோம்
கலைமகள் கோயில் எனத் திகழும்
எம் கலைக் கூடத்தை வணங்கிடுவோம்
உண்மை அன்பும் உள நிறைப் பண்பும்
கொண்டுனை வாழ்த்துகின்றோம்`,
  lyricsEn: `Uyir Udal Porul Ena Ulavadum Thaaye
Unai Naam Vanangugindrom
Unmai Anbum Ula Nirai Panbum
Kondunai Vaalthugindrom
Uvanthe Emmaik Kaathiduvaaye Vanangi Naam Vaalthugindrom

Vaareer Mangai Valam Perave
Valarseer Udappu Nagarinile
Kaarirul Ottida Nee Yezhunthaai
Kalvi Olichudar Veesi Nindraai
Tamil Maha Vidyalayam Enum Naamam
Thannoli Soodi Nindraai
Unmai Anbum Ula Nirai Panbum
Kondunai Vaalthugindrom

Amilthaan Tamil Mozhi Thaayaagum
Aangilam Sinhalam Mozhiyodum
Ariviyal Kalaiyiyal Poruliyalum
Amaivurak Katrup Payan Peruvom
Kalaimagal Koil Enath Thigazhum
Em Kalaik Koodathai Vanangiduvom
Unmai Anbum Ula Nirai Panbum
Kondunai Vaalthugindrom`,
  summaryTa:
    'எமது கல்வித் தாயாகிய பு/உடப்பு தமிழ் மகா வித்தியாலயத்தை உயிர், உடல், பொருளாகப் போற்றி வணங்குகின்றோம். அறியாமை என்ற இருளைப் போக்கி, கலைமகள் வீற்றிருக்கும் திருக்கோயிலாக நின்று, எம் மாணவர்களுக்கு அறிவொளி வீசும் தாய் மகா வித்தியாலயத்தை நெஞ்சார வாழ்த்திப் புகழ்கின்றோம்.',
  summaryEn:
    'Our school anthem is a solemn hymn of gratitude and reverence to our alma mater, the mother of enlightenment. It pledges our lifelong dedication, celebrates the dispelling of ignorance in our historic village, and resolves to uphold moral nobility and academic excellence in service to our society.',
};
