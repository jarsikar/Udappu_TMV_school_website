export interface Notice {
  id: string;
  slug?: string;
  category: 'Urgent' | 'Exam' | 'Holiday' | 'General';
  title_ta: string;
  title_en: string;
  date: string;
  summary_ta: string;
  summary_en: string;
  pdfUrl?: string;
  pdfFilename?: string;
  isUrgentTicker?: boolean;
  photos?: string[];
  images?: string[];
}

export interface SchoolEvent {
  id: string;
  slug: string;
  title_ta: string;
  title_en: string;
  eventDate: string;
  coverImage: string;
  image?: string;
  summary_ta: string;
  summary_en: string;
  category: 'Academics' | 'Sports' | 'Co-Curricular';
  location_ta?: string;
  location_en?: string;
  article_ta?: string;
  article_en?: string;
  photos?: string[];
  images?: string[];
  highlightPhotos?: string[];
  galleryPhotos?: string[];
  morePhotosUrl?: string;
}

export interface Achievement {
  id: string;
  slug?: string;
  title_ta: string;
  title_en: string;
  description_ta: string;
  description_en: string;
  date: string;
  photos: string[];
  images?: string[];
  morePhotosUrl?: string;

  // Optional legacy fields for backwards compatibility
  studentOrTeam_ta?: string;
  studentOrTeam_en?: string;
  competition_ta?: string;
  competition_en?: string;
  awardWon_ta?: string;
  awardWon_en?: string;
  category?: 'academic' | 'sports' | 'cultural' | 'cocurricular' | 'Academics' | 'Sports' | 'Co-Curricular' | string;
  year?: number;
  photo?: string;
  image?: string;
  highlightPhotos?: string[];
}

export const ACHIEVEMENT_CATEGORY_LABELS: Record<string, { ta: string; en: string }> = {
  All: { ta: 'அனைத்தும்', en: 'All' },
  academic: { ta: 'கல்விப் பிரிவு', en: 'Academic' },
  sports: { ta: 'விளையாட்டுத்துறை', en: 'Sports' },
  cultural: { ta: 'கலை & கலாச்சாரம்', en: 'Arts & Cultural' },
  cocurricular: { ta: 'இணைப்பாட போட்டிகள்', en: 'Co-Curricular' },
};

export function normalizeAchievementCategory(raw?: string): string {
  if (!raw) return 'academic';
  const v = raw.toLowerCase().trim();
  if (v === 'sports') return 'sports';
  if (v === 'cultural' || v === 'arts' || v === 'co-curricular') return 'cultural';
  if (v === 'cocurricular' || v === 'co_curricular') return 'cocurricular';
  if (v === 'academics' || v === 'academic') return 'academic';
  return v;
}

export function getAchievementCategoryLabel(raw: string | undefined, language: 'ta' | 'en'): string {
  const key = normalizeAchievementCategory(raw);
  const mapped = ACHIEVEMENT_CATEGORY_LABELS[key];
  if (mapped) return language === 'ta' ? mapped.ta : mapped.en;
  return raw || (language === 'ta' ? 'சாதனை' : 'Honor');
}

export interface GalleryItem {
  id: string;
  title_ta: string;
  title_en: string;
  category: string;
  imageUrl: string;
  photosCount: number;
  photos?: string[];
}

export interface SchoolHouse {
  name_ta: string;
  name_en: string;
  colorName_ta: string;
  colorName_en: string;
  colorHex: string;
  motto_ta: string;
  motto_en: string;
  master_ta?: string;
  master_en?: string;
}

export interface TimelineMilestone {
  year: string;
  title_ta: string;
  title_en: string;
  description_ta: string;
  description_en: string;
}

export interface AcademicDivision {
  id: string;
  title_ta: string;
  title_en: string;
  grades_ta: string;
  grades_en: string;
  description_ta: string;
  description_en: string;
  subjects_ta: string[];
  subjects_en: string[];
  icon: string;
}

export interface Facility {
  id: string;
  title_ta: string;
  title_en: string;
  description_ta: string;
  description_en: string;
  imageUrl: string;
  features_ta: string[];
  features_en: string[];
}

export interface ClubOrSociety {
  id: string;
  name_ta: string;
  name_en: string;
  category: string;
  description_ta: string;
  description_en: string;
  activities_ta: string[];
  activities_en: string[];
  icon: string;
}

export interface SportsDiscipline {
  id: string;
  name_ta: string;
  name_en: string;
  description_ta: string;
  description_en: string;
  achievements_ta: string;
  achievements_en: string;
  imageUrl: string;
}

export interface SiteSettings {
  schoolName_ta: string;
  schoolName_en: string;
  motto_ta: string;
  motto_en: string;
  foundedYear: number;
  yearsOfExcellence: number;
  totalStudents: number;
  totalTeachers: number;
  awardsCount: number;
  principalName_ta: string;
  principalName_en: string;
  principalDesignation_ta: string;
  principalDesignation_en: string;
  principalPhoto: string;
  principalMessage_ta: string;
  principalMessage_en: string;
  phone: string;
  email: string;
  address_ta: string;
  address_en: string;
  urgentTicker_ta: string;
  urgentTicker_en: string;
}

export interface SchoolRegistry {
  censusNo: string;
  schoolId: string;
  schoolType: string;
  landArea: string;
  division_ta: string;
  division_en: string;
  zone_ta: string;
  zone_en: string;
  province_ta: string;
  province_en: string;
  dsDivision_ta: string;
  dsDivision_en: string;
  gnDivision_ta: string;
  gnDivision_en: string;
  address_ta: string;
  address_en: string;
  phone: string;
  email: string;
  founder_ta: string;
  founder_en: string;
  principal_ta: string;
  principal_en: string;
}

export const mockSchoolRegistry: SchoolRegistry = {
  censusNo: "18136",
  schoolId: "85323",
  schoolType: "Collegiate (Grades 1–13)",
  landArea: "Spacious Campus Grounds",
  division_ta: "புத்தளம் தெற்கு கோட்டம்",
  division_en: "Puttalam South Division",
  zone_ta: "புத்தளம் கல்வி வலயம்",
  zone_en: "Puttalam Education Zone",
  province_ta: "வடமேல் மாகாணம்",
  province_en: "North Western Province",
  dsDivision_ta: "முந்தல் பிரதேச செயலகம்",
  dsDivision_en: "Mundel Divisional Secretariat",
  gnDivision_ta: "594, உடப்பு",
  gnDivision_en: "GN Division 594, Udappu",
  address_ta: "பிரதான வீதி, உடப்பு 61004",
  address_en: "Main Street, Udappu 61004, Puttalam",
  phone: "032-2258658",
  email: "udapputmv@gmail.com",
  founder_ta: "திரு. மு. இளையதம்பி மற்றும் ஊர்மக்கள்",
  founder_en: "Mr. M. Ilayathambi & the People of Udappu Village",
  principal_ta: "திரு. பூ. சுகந்தன் (இ.அ.சே. III)",
  principal_en: "Mr. Poo. Suganthan (SLPS III)",
};

export const mockSiteSettings: SiteSettings = {
  schoolName_ta: "பு/உடப்பு தமிழ் மகா வித்தியாலயம்",
  schoolName_en: "P/Udappu Tamil Maha Vidyalayam",
  motto_ta: "ஓது - உணர் - ஒழுகு",
  motto_en: "Learn • Realize • Practice (ஓது - உணர் - ஒழுகு)",
  foundedYear: 1903,
  yearsOfExcellence: 123,
  totalStudents: 451,
  totalTeachers: 37,
  awardsCount: 89,
  principalName_ta: "திரு. பூ. சுகந்தன்",
  principalName_en: "Mr. Poo. Suganthan",
  principalDesignation_ta: "அதிபர் (இலங்கை அதிபர் சேவை III)",
  principalDesignation_en: "Principal (SLPS III)",
  principalPhoto: "",
  principalMessage_ta: "பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் உத்தியோகபூர்வ இணையத்தளத்திற்கு உங்களை அன்புடன் வரவேற்கின்றோம். 1903 ஆம் ஆண்டு ஆரம்பிக்கப்பட்டு 2003 இல் நூற்றாண்டு கண்ட எமது பாடசாலை, கடந்த 123+ வருடங்களுக்கும் மேலாக உடப்பு மண்ணில் கல்வி, கலை, ஒழுக்கம் மற்றும் விளையாட்டுத் துறைகளில் வரலாற்றுச் சாதனைகளை நிலைநாட்டி வருகின்றது. சிறந்த கல்வியின் மூலம் சிரேஷ்டமான பிள்ளை, தரமான கல்வி, திறமையான மாணவன் என்ற எமது நோக்கக்கூற்றை அடைவதே எமது இலட்சியமாகும்.",
  principalMessage_en: "A very warm welcome to the official digital portal of P/Udappu Tamil Maha Vidyalayam. Founded in 1903 and having celebrated our historic Centenary in 2003, our institution has served as a beacon of academic excellence, discipline, and cultural heritage for over 123 years. Dedicated to our motto 'Learn • Realize • Practice', our mission is to build a progressive society capable of meeting future challenges.",
  phone: "032-2258658",
  email: "udapputmv@gmail.com",
  address_ta: "பிரதான வீதி, உடப்பு 61004, புத்தளம்",
  address_en: "Main Street, Udappu 61004, Puttalam",
  urgentTicker_ta: "பு/உடப்பு தமிழ் மகா வித்தியாலயம் உங்களை அன்புடன் வரவேற்கிறது • ஒழுக்கமும் அறிவும் எம் கண் • P/Udappu Tamil Maha Vidyalayam",
  urgentTicker_en: "Welcome to P/Udappu Tamil Maha Vidyalayam • Discipline and Knowledge are our Eyes • பு/உடப்பு தமிழ் மகா வித்தியாலயம்",
};

export const mockTimeline: TimelineMilestone[] = [
  {
    year: "1903",
    title_ta: "பாடசாலை ஸ்தாபிதம்",
    title_en: "Foundation of the School",
    description_ta: "திரு. மு. இளையதம்பி (முதலாவது அதிபர்) அவர்களின் அர்ப்பணிப்புடன் உடப்பு கிராமத்து மக்களின் ஒத்துழைப்பினால் ஆரம்பப் பாடசாலையாக உடப்பு கிராமத்தில் உதயமாகியது.",
    description_en: "Founded by Mr. M. Ilayathambi (First Principal) together with the village community of Udappu as a pioneering elementary school.",
  },
  {
    year: "1968",
    title_ta: "தமிழ் மகா வித்தியாலயமாக தரமுயர்வு",
    title_en: "Elevated to Tamil Maha Vidyalayam",
    description_ta: "மாணவர் எண்ணிக்கை அதிகரித்து, க.பொ.த. சாதாரண தரம் மற்றும் உயர்தர கலை, வர்த்தகப் பிரிவுகளுடன் கூடிய பூரண மகா வித்தியாலயமாக பரிணமித்தது.",
    description_en: "Upgraded to a comprehensive collegiate Tamil Maha Vidyalayam, introducing secondary education alongside G.C.E. A/L Arts and Commerce streams.",
  },
  {
    year: "2003",
    title_ta: "நூற்றாண்டு விழா (Centenary Jubilee)",
    title_en: "100th Year Centenary Jubilee",
    description_ta: "100 ஆண்டுகால கல்விப் பணியைக் கொண்டாடும் நூற்றாண்டு விழா கிராம மக்களின் பேராதரவுடன் விமரிசையாகக் கொண்டாடப்பட்டு நூற்றாண்டு நினைவுத் தூபி நிறுவப்பட்டது.",
    description_en: "Celebrated the historic 100th Year Centenary Jubilee (1903–2003) marking a century of educational enlightenment in Udappu.",
  },
  {
    year: "2026",
    title_ta: "123+ ஆண்டுகால வளர்ச்சி & நவீன வளாகம்",
    title_en: "123+ Years of Legacy & Modern Campus",
    description_ta: "விசாலமான வளாகத்தில் 22 இணை வகுப்பறைகள், 451 மாணவர்கள், 37 நிரந்தர ஆசிரியர்கள், அபிவிருத்தி உத்தியோகத்தர், பயிற்றுவிப்பாளர், சுறுசுறுப்பான பாடசாலை அபிவிருத்தி சங்கம் (SDS) மற்றும் பழைய மாணவர் சங்கம் (PPA) என்பவற்றுடன் கம்பீரமாக இயங்குகின்றது.",
    description_en: "A vibrant collegiate institution with 22 parallel classes from Grade 1 to 13 (Arts & Commerce streams), 451 students, 37 faculty members, Development Officer, Sports Coach, active SDS, and PPA.",
  },
];

export const mockVisionMission = {
  vision_ta: "சிறந்த கல்வியின் மூலம் சிரேஷ்டமான பிள்ளை, தரமான கல்வி, திறமையான மாணவன்.",
  vision_en: "Molding noble children and skilled students through excellence and quality in education.",
  mission_ta: "நவீன கல்வி உத்திகள் மூலம் எதிர்கால சவால்களுக்கு முகம் கொடுக்கக்கூடிய முன்னேற்றகரமான ஒரு சமூகத்தை அர்ப்பணிப்புடன் உருவாக்குதல்.",
  mission_en: "Dedicated to building a progressive society capable of meeting future challenges through modern educational strategies.",
  values: [
    {
      title_ta: "ஓது (Learn)",
      title_en: "Learn • Pursuit of Knowledge",
      desc_ta: "தொடர்ச்சியான அறிவுத் தேடலும் கற்றலும்.",
      desc_en: "Continuous learning and intellectual growth.",
    },
    {
      title_ta: "உணர் (Realize)",
      title_en: "Realize • Moral Conscience",
      desc_ta: "அறநெறி, விழுமியங்கள் மற்றும் சுய விழிப்புணர்வை உணர்தல்.",
      desc_en: "Awakening self-awareness, character, and ethical values.",
    },
    {
      title_ta: "ஒழுகு (Practice)",
      title_en: "Practice • Noble Conduct",
      desc_ta: "கற்ற நற்பண்புகளை வாழ்க்கையில் நடைமுறைப்படுத்துதல்.",
      desc_en: "Practicing learned wisdom and virtue in daily life.",
    },
  ],
};

export const mockAnthem = {
  title_ta: "பாடசாலைக் கீதம்",
  title_en: "School Anthem",
  author_ta: "பாடல் வரிகள்: தெய்வத் திரு. பெரி. சோமாஸ்கந்தர் (முன்னாள் அதிபர்)",
  author_en: "Lyrics by: Late Mr. Peri. Somaskandar (Former Principal)",
  lyrics_ta: [
    "உயிர் உடல் பொருள் என உலவிடும் தாயே",
    "உனை நாம் வணங்குகின்றோம்",
    "உண்மை அன்பும் உள நிறைப் பண்பும்",
    "கொண்டுனை வாழ்த்துகின்றோம்",
    "உவந்தே எம்மைக் காத்திடுவாயே வணங்கி நாம் வாழ்த்துகின்றோம்",
    "",
    "வாரீர் மங்கை வளம் பெறவே",
    "வளர்சீர் உடப்பு நகரினிலே",
    "காரிருள் ஓட்டிட நீ யெழுந்தாய்",
    "கல்வி ஒளிச்சுடர் வீசி நின்றாய்",
    "தமிழ் மகா வித்தியாலயம் எனும் நாமம்",
    "தன்னொளி சூடி நின்றாய்",
    "உண்மை அன்பும் உள நிறைப் பண்பும்",
    "கொண்டுனை வாழ்த்துகின்றோம்",
    "உவந்தே எம்மைக் காத்திடுவாயே வணங்கி",
    "நாம் வாழ்த்துகின்றோம்",
    "",
    "அமிழ்தான் தமிழ் மொழி தாயாகும்",
    "ஆங்கிலம் சிங்களம் மொழியோடும்",
    "அறிவியல் கலையியல் பொருளியலும்",
    "அனைத்தையும் அறிந்திடுவோம்",
    "அன்புறு அதிபர் ஆசானோடும்",
    "அம்மை அப்பர் துணையோடும்",
    "",
    "ஆயகலை யெல்லாம் நாம் படித்துயர்வோம்",
    "அன்னை வித்தியாலயம் வாழியவே!"
  ],
  lyrics_en: [
    "Uyir udal porul ena ulavidum thaaye",
    "Unai naam vanangukindrom",
    "Unmai anbum ula niraip panbum",
    "Kondunai vaazhthukindrom",
    "Uvanthe emmaik kaathiduvaaye vanangi naam vaazhthukindrom",
    "",
    "Vaareer mangai valam perave",
    "Valarseer Udappu nagarinile",
    "Kaarirul ottida nee yelunthaai",
    "Kalvi olichudar veesi nindraai",
    "Tamil Maha Vidyalayam enum naamam",
    "Thannoli soodi nindraai",
    "Unmai anbum ula niraip panbum",
    "Kondunai vaazhthukindrom",
    "Uvanthe emmaik kaathiduvaaye vanangi",
    "Naam vaazhthukindrom",
    "",
    "Amizhthaan Tamil mozhi thaayaagum",
    "Aangilam Singalam mozhiyodum",
    "Ariviyal kalaiyiyal poruliyalum",
    "Anaiththaiyum arinthiduvom",
    "Anburu athibar aasaanodum",
    "Ammai appar thunaiyodum",
    "",
    "Aayakalai yellaam naam padiththuyarvom",
    "Annai Vidyalayam vaazhiyave!"
  ],
  summary_ta: "எம் உயிரும் உடலும் பொருளுமாய் விளங்கும் எம் தாயாம் உடப்புத் தமிழ் மகா வித்தியாலயமே! உன்னை நாம் உண்மையான அன்போடும் உளநிறை பண்போடும் வணங்கி வாழ்த்துகின்றோம். வளம் கொழிக்கும் உடப்பு நகரிலே அறியாமை எனும் காரிருளை அகற்றி, கல்வி எனும் ஒளிச்சுடரை வீசித் திகழும் எம் வித்தியாலயமே! தாய்மொழியாம் தமிழ், ஆங்கிலம், சிங்களம் ஆகிய மும்மொழிகளோடு விஞ்ஞானம், கலை, வர்த்தகம் ஆகிய துறைகளிலும் சிறந்து விளங்க, மதிப்பிற்குரிய அதிபர், ஆசிரியர்கள் மற்றும் பெற்றோர்களின் வழிகாட்டலில் நாம் என்றும் வெற்றி நடைபோடுவோம். வாழ்க எமது அன்னை வித்தியாலயம்!",
  summary_en: "Hail our Alma Mater Udappu! You who dwell as life, body, and soul, we bow to you with true love and virtues in our hearts. In the flourishing town of Udappu, you arose to banish darkness and radiate the golden light of learning as Tamil Maha Vidyalayam. Embracing mother tongue Tamil, English, and Sinhala, mastering sciences, arts, and commerce, guided by our respected principal, teachers, and parents, we achieve excellence in all disciplines and sing your praise: Long live Mother Vidyalayam!",
};

export const mockAcademicDivisions: AcademicDivision[] = [
  {
    id: "primary",
    title_ta: "ஆரம்பப் பிரிவு",
    title_en: "Primary Section",
    grades_ta: "தரம் 1 முதல் தரம் 5 வரை",
    grades_en: "Grades 1 to 5",
    description_ta: "செயற்பாடு வழி கற்றல், விளையாட்டு முறை, மொழித்திறன் மற்றும் கணித அடிப்படைகளை மகிழ்ச்சியான சூழலில் கற்றுக்கொடுக்கின்றோம். 158 மாணவர்கள் கல்வி பயில்கின்றனர். தரம் 5 புலமைப்பரிசில் பரீட்சையில் 79% மாணவர்கள் 70 க்கும் அதிகமான புள்ளிகளைப் பெற்று சிறந்து விளங்குகின்றனர்.",
    description_en: "Activity-based, joyful foundational learning nurturing numeracy, literacy, and environmental skills for 158 young students across 7 parallel classes. Impressive 79% of students score above 70 marks in the Grade 5 Scholarship Examination.",
    subjects_ta: ["தமிழ் மொழி", "ஆங்கிலம்", "கணிதம்", "சுற்றாடல் சார் செயற்பாடுகள்", "சமயக் கல்வி (சைவநெறி / இஸ்லாம்)", "சித்திரம் & அழகியல்"],
    subjects_en: ["Tamil Language", "English", "Mathematics", "Environmental Studies", "Religious Studies (Saivaism / Islam)", "Art & Aesthetics"],
    icon: "BookOpen",
  },
  {
    id: "junior-secondary",
    title_ta: "இடைநிலைப் பிரிவு",
    title_en: "Junior Secondary",
    grades_ta: "தரம் 6 முதல் தரம் 9 வரை",
    grades_en: "Grades 6 to 9",
    description_ta: "181 மாணவர்கள் கல்வி பயிலும் இடைநிலைப் பிரிவில் விஞ்ஞான ஆய்வுகூட பரிசோதனைகள், தகவல் தொடர்பாடல் தொழினுட்பம், நடைமுறை கணிதம் மற்றும் இரண்டாம் மொழிக் கல்வி என்பன பலப்படுத்தப்படுகின்றன.",
    description_en: "Dedicated academic development for 181 students across 8 parallel classes, strengthening analytical inquiry, foundational science experiments, bilingual literacy, and ICT skills.",
    subjects_ta: ["முதலாம் மொழி (தமிழ்)", "ஆங்கிலம்", "விஞ்ஞானம்", "கணிதம்", "வரலாறு", "புவியியல்", "குடிமைக்கல்வி", "நடைமுறை தொழினுட்பத் திறன்", "தகவல் தொடர்பாடல் (ICT)", "சுகாதாரமும் உடற்கல்வியும்"],
    subjects_en: ["First Language (Tamil)", "English", "Science", "Mathematics", "History", "Geography", "Civics", "Practical & Technical Skills", "ICT", "Health & Physical Education"],
    icon: "GraduationCap",
  },
  {
    id: "senior-secondary",
    title_ta: "சாதாரண தரப் பிரிவு (O/L)",
    title_en: "Senior Secondary (G.C.E. O/L)",
    grades_ta: "தரம் 10 மற்றும் தரம் 11",
    grades_en: "Grades 10 & 11",
    description_ta: "78 மாணவர்கள் க.பொ.த. சாதாரண தரப் பரீட்சைக்குத் தயாராகும் வகையில் தீவிர மாதிரி வினாத்தாள் பயிற்சிகள், சிறப்புக் கருத்தரங்குகள் மற்றும் வழிகாட்டல் வகுப்புகள் முன்னெடுக்கப்படுகின்றன.",
    description_en: "Rigorous academic coaching for 78 students across 4 parallel classes preparing for the national G.C.E. O/L exams with comprehensive syllabus coverage and seminar series.",
    subjects_ta: ["தமிழ்", "கணிதம்", "விஞ்ஞானம்", "வரலாறு", "ஆங்கிலம்", "சைவநெறி / இஸ்லாம்", "வணிகக் கல்வியும் கணக்கீடும்", "புவியியல்", "இரண்டாம் மொழி (சிங்களம்)", "சித்திரம்", "தமிழ் இலக்கியம்", "நடனம்", "சுகாதாரமும் உடற்கல்வியும்"],
    subjects_en: ["Tamil", "Mathematics", "Science", "History", "English", "Saivaism / Islam", "Commerce & Accounting", "Geography", "Second Language Sinhala", "Art", "Tamil Literature", "Dancing", "Health & Physical Education"],
    icon: "FileCheck",
  },
  {
    id: "collegiate-al",
    title_ta: "உயர்தரப் பிரிவு (G.C.E. A/L)",
    title_en: "Collegiate Section (G.C.E. A/L)",
    grades_ta: "தரம் 12 மற்றும் தரம் 13 (கலை & வர்த்தகப் பிரிவுகள்)",
    grades_en: "Grades 12 & 13 (Arts & Commerce Streams)",
    description_ta: "பல்கலைக்கழக பிரவேசத்தை இலக்காகக் கொண்ட கலை மற்றும் வர்த்தகப் பிரிவுகள் இயங்குகின்றன. கலைப்பிரிவில் 89% மாணவர்கள் பல்கலைக்கழக தகைமை பெற்று வரலாறு படைத்துள்ளனர்.",
    description_en: "Providing structured Advanced Level instruction in Arts and Commerce streams, attaining an exceptional 89% university entrance qualification rate with standout results in Arts subjects.",
    subjects_ta: [
      "கலைப் பிரிவு (Arts Stream): புவியியல், அரசறிவியல், இந்து நாகரிகம், சித்திரம், நாடகமும் அரங்கியலும் (89% பல்கலைக்கழக தகைமை)",
      "வர்த்தகப் பிரிவு (Commerce Stream): வணிகக் கல்வி, கணக்கீடு, பொருளியல்",
      "பொதுப் பாடங்கள்: பொது ஆங்கிலம் & தகவல் தொழினுட்பம் (GIT)"
    ],
    subjects_en: [
      "Arts Stream: Geography, Political Science, Hindu Civilization, Art, Drama & Theatre (89% University Qualification Rate)",
      "Commerce Stream: Business Studies, Accounting, Economics",
      "Common Curriculum: General English & General Information Technology (GIT)"
    ],
    icon: "Award",
  },
];

export const mockFacilities: Facility[] = [
  {
    id: "fac-science-labs",
    title_ta: "விஞ்ஞான ஆய்வுகூடம் (Science Lab - O/L)",
    title_en: "Science Laboratory (O/L Practical Unit)",
    description_ta: "க.பொ.த. சாதாரண தர மாணவர்களுக்கான செய்முறை பரிசோதனை வசதிகளுடன் கூடிய விஞ்ஞான ஆய்வுகூடம்.",
    description_en: "Fully equipped practical science laboratory tailored for G.C.E. Ordinary Level experiments and scientific observation.",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    features_ta: ["நுண்ணோக்கிகள் & அளவீட்டுக் கருவிகள்", "பாதுகாப்பான பரிசோதனை மேசைகள்", "இரசாயன மற்றும் தாவரவியல் மாதிரிகள்"],
    features_en: ["Optical microscopes & measuring instruments", "Safety experiment workstations", "Chemical and botanical study specimens"],
  },
  {
    id: "fac-ict-center",
    title_ta: "கணினி அலகு (Computer Unit / ICT Lab)",
    title_en: "Computer Unit (ICT Laboratory)",
    description_ta: "நவீன கணினிகள் மற்றும் அதிவேக இணைய இணைப்புடன் கூடிய பாடசாலை கணினி தொழினுட்ப ஆய்வு மையம்.",
    description_en: "Dedicated computer laboratory offering digital literacy, GIT syllabus modules, and computer applications for students.",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    features_ta: ["நவீன கணினி பணித்தளங்கள்", "இணைய வசதி & மல்டிமீடியா வழிகாட்டல்", "தகவல் தொழினுட்ப செய்முறை வகுப்புகள்"],
    features_en: ["Modern computer workstations", "Internet access & multimedia projector", "Practical ICT & GIT curriculum training"],
  },
  {
    id: "fac-library",
    title_ta: "பாடசாலை நூலகம் (School Library)",
    title_en: "School Library & Reading Resource Center",
    description_ta: "ஆயிரக்கணக்கான பாடப்புத்தகங்கள், பொது அறிவு நூல்கள், பருவ இதழ்கள் மற்றும் அமைதியான வாசிப்பு வசதிகள்.",
    description_en: "A rich repository of curriculum reference books, literary works, encyclopedias, and a tranquil student reading environment.",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    features_ta: ["அமைதியான வாசிப்பு மண்டபம்", "பாடசாலை பாடத்திட்ட குறிப்பு நூல்கள்", "தினசரி பத்திரிகைகள் & சஞ்சிகைகள்"],
    features_en: ["Peaceful reading room", "Curriculum reference textbooks", "Daily newspapers & educational magazines"],
  },
  {
    id: "fac-english-unit",
    title_ta: "ஆங்கில மொழி அலகு (English Unit)",
    title_en: "English Language Activity Unit",
    description_ta: "மாணவர்களின் ஆங்கில மொழிப் பேச்சு, வாசிப்பு மற்றும் தகவல் பரிமாற்றத் திறன்களை மேம்படுத்தும் சிறப்பு அலகு.",
    description_en: "Dedicated English activity unit focusing on communicative English, speech training, vocabulary, and oratory development.",
    imageUrl: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    features_ta: ["ஒலி-ஒளி கற்றல் சாதனங்கள்", "ஆங்கில மொழி உரையாடல் பயிற்சிகள்", "ஆங்கில நாடக & விவாதப் பட்டறைகள்"],
    features_en: ["Audio-visual language tools", "Spoken English conversation sessions", "English drama & debate workshops"],
  },
  {
    id: "fac-aesthetics",
    title_ta: "நடனம் & அழகியல் அரங்கம் (Dance & Aesthetics Room)",
    title_en: "Dance & Aesthetics Studio",
    description_ta: "பாரம்பரிய பரதநாட்டியம், நாடகம், பண்ணிசை மற்றும் சித்திரக் கலை பயிற்சிகளுக்கான விசேட அரங்கம்.",
    description_en: "Spacious aesthetic hall dedicated to Bharatanatyam dance rehearsals, traditional theatre arts, and creative expressions.",
    imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    features_ta: ["நாட்டியப் பயிற்சி மேடை & கண்ணாடிகள்", "பாரம்பரிய இசைக்கருவிகள்", "நாடகப் பயிற்சி வசதிகள்"],
    features_en: ["Mirrored dance floor & rehearsal stage", "Traditional musical instruments", "Drama & theatre practice facilities"],
  },
  {
    id: "fac-main-hall",
    title_ta: "பிரதான மண்டபம் (Main Assembly Hall)",
    title_en: "Main School Assembly Hall",
    description_ta: "பாடசாலை காலை ஆராதனை, பரிசளிப்பு விழா, கலை நிகழ்வுகள் மற்றும் பெற்றோர் கூட்டங்கள் நடைபெறும் விசாலமான மண்டபம்.",
    description_en: "Grand multipurpose hall hosting morning assemblies, prize givings, cultural festivals, and community gatherings.",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    features_ta: ["மேடை & நவீன ஒலி பெருக்கி கட்டமைப்பு", "பெரிய அமர்வு வசதி", "நிகழ்வு அலங்கார ஏற்பாடுகள்"],
    features_en: ["Elevated performance stage with PA system", "Large student seating capacity", "Event staging and presentation facilities"],
  },
  {
    id: "fac-two-story",
    title_ta: "இரு மாடிக் கட்டடத் தொகுதி (Two-Story Classroom Block)",
    title_en: "Two-Story Classroom Complex",
    description_ta: "நவீன காற்றோட்ட வசதிகளுடன் கூடிய வகுப்பறைகள் அமைந்த முதன்மை கற்றல் கட்டடத் தொகுதி.",
    description_en: "Modern two-story educational facility providing airy, well-lit classrooms for secondary and collegiate students.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    features_ta: ["காற்றோட்டமான விசாலமான வகுப்பறைகள்", "மாணவர் கரும்பலகை & மேசை வசதிகள்", "பாதுகாப்பான மாடிப் படிக்கட்டுகள்"],
    features_en: ["Spacious and well-ventilated classrooms", "Student desks and whiteboard fittings", "Safe multi-floor staircase design"],
  },
  {
    id: "fac-sports",
    title_ta: "விளையாட்டுப் பிரிவு & ஓடுதள மைதானம் (Sports Unit & Athletic Grounds)",
    title_en: "Sports Unit, Pavilion & Athletic Track Playground",
    description_ta: "விசாலமான நிலப்பரப்பில் அமைந்துள்ள விளையாட்டு மைதானம், பார்வையாளர் அரங்கம் மற்றும் தடகள ஓடுதளம்.",
    description_en: "Spanning our extensive sports grounds, equipped with an athletic track, team sports pitches, and spectator pavilion.",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    features_ta: ["தடகள ஓடுதளம் & உதைபந்தாட்ட களம்", "பார்வையாளர் அரங்கம் (Pavilion)", "விளையாட்டு உபகரணப் பிரிவு & உடற்பயிற்சிக் களம்"],
    features_en: ["Athletic running track & football ground", "Covered spectator pavilion", "Sports equipment store and fitness field"],
  },
  {
    id: "fac-children-park",
    title_ta: "சிறுவர் பூங்கா (Children's Primary Park)",
    title_en: "Children's Primary Play Park",
    description_ta: "ஆரம்பப் பிரிவு மாணவர்களின் மகிழ்ச்சியான உடல் வளர்ச்சிக்கும் விளையாட்டுக்கும் ஏற்ற பாதுகாப்பான விளையாட்டுப் பூங்கா.",
    description_en: "Safe and colorful recreational play area featuring swings and slides designed for primary school students.",
    imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    features_ta: ["ஊஞ்சல், சறுக்கு மரம் மற்றும் விளையாட்டு உபகரணங்கள்", "பசுமையான பாதுகாப்பான சூழல்", "ஆரம்பப் பிரிவு விளையாட்டுப் பகுதி"],
    features_en: ["Swings, slides, and outdoor playsets", "Safe fenced green play area", "Dedicated recreational space for Grades 1–5"],
  },
  {
    id: "fac-kovil-mandapam",
    title_ta: "விநாயகர் ஆலயம் & சரஸ்வதி மண்டபம் (Vinayagar Kovil & Saraswathi Mandapam)",
    title_en: "Vinayagar Kovil & Saraswathi Mandapam",
    description_ta: "பாடசாலை வளாகத்தினுள் அமைந்துள்ள அருள்மிகு விநாயகர் ஆலயம் மற்றும் கலைவாணி சரஸ்வதி தேவி வழிபாட்டு மண்டபம்.",
    description_en: "Sacred campus shrine of Lord Vinayagar and Saraswathi Devi Mandapam for daily spiritual devotion and blessings.",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    features_ta: ["தினசரி காலை ஆராதனை வழிபாடுகள்", "நவராத்திரி & சரஸ்வதி பூஜை விசேட விழாக்கள்", "ஆன்மீக அமைதியான சூழல்"],
    features_en: ["Daily morning devotional prayers", "Annual Navarathri & Saraswathi Pooja celebrations", "Tranquil spiritual sanctuary for student peace"],
  },
];

export const mockClubs: ClubOrSociety[] = [
  {
    id: "club-kala",
    name_ta: "கலா மன்றம்",
    name_en: "Arts & Cultural Club (Kala Mandram)",
    category: "Arts & Culture",
    description_ta: "மாணவர்களின் நாட்டியம், சங்கீதம், நாடகம் மற்றும் பாரம்பரிய கலைத்திறன்களை பேணி வளர்க்கும் கலாசார மன்றம்.",
    description_en: "Fostering traditional music, dance, theatre, and indigenous artistic expressions among students.",
    activities_ta: ["ஆண்டு கலை விழா & நாடக அரங்கேற்றம்", "பாரம்பரிய இசைக் கச்சேரி", "நாடகப் பட்டறை & மேடை நாடகங்கள்"],
    activities_en: ["Annual Kalai Vizha cultural showcase", "Traditional Carnatic & instrumental music concerts", "Drama and stage performance workshops"],
    icon: "Palette",
  },
  {
    id: "club-social-science",
    name_ta: "சமூக விஞ்ஞான மன்றம்",
    name_en: "Social Science Club",
    category: "Social Sciences",
    description_ta: "வரலாறு, புவியியல், குடியியல் மற்றும் சமூக விழுமியங்கள் குறித்த விழிப்புணர்வை மாணவர்களிடையே மேம்படுத்தும் மன்றம்.",
    description_en: "Enhancing student understanding of history, geography, civic awareness, and social studies.",
    activities_ta: ["வரலாற்று களப்பயணங்கள்", "சமூக விழிப்புணர்வு கருத்தரங்குகள்", "வரைபட வாசிப்பு & புவியியல் ஆய்வுகள்"],
    activities_en: ["Historical field trips & archaeological visits", "Civic and social awareness seminars", "Geography mapping and quiz competitions"],
    icon: "Globe",
  },
  {
    id: "club-commerce",
    name_ta: "வணிக மன்றம்",
    name_en: "Commerce Club",
    category: "Commerce",
    description_ta: "வணிகக் கல்வி, கணக்கியல், பொருளியல் மற்றும் இளம் தொழில்முனைவோர் திறன்களை மாணவர்களிடையே ஊக்குவிக்கும் மன்றம்.",
    description_en: "Promoting business education, accounting principles, economics, and entrepreneurial skills.",
    activities_ta: ["வணிக தின விழா (Commerce Day)", "இளம் தொழில்முனைவோர் சந்தை", "கணக்கியல் வினாடி வினாப் போட்டிகள்"],
    activities_en: ["Commerce Day celebrations", "Young entrepreneurs mini-market", "Accounting and business quizzes"],
    icon: "TrendingUp",
  },
  {
    id: "club-english",
    name_ta: "ஆங்கில மன்றம்",
    name_en: "English Literary Club",
    category: "Language & Literature",
    description_ta: "ஆங்கிலப் பேச்சு, எழுத்து, விவாதம் மற்றும் பொது மேடைப் பேச்சாற்றலை பயிற்றுவித்து ஆங்கில அறிவை வளர்க்கும் மன்றம்.",
    description_en: "Developing English language proficiency, public speaking, creative writing, and inter-school debates.",
    activities_ta: ["ஆங்கில விவாதப் போட்டிகள்", "Spell Master & Scrabble போட்டிகள்", "ஆங்கில நாடகப் பட்டறை"],
    activities_en: ["Inter-school debating", "Spelling Bee tournaments", "English drama & creative writing workshops"],
    icon: "BookOpen",
  },
  {
    id: "club-science",
    name_ta: "விஞ்ஞான மன்றம்",
    name_en: "Science Club",
    category: "Science",
    description_ta: "விஞ்ஞான ஆய்வுகள், புத்தாக்க கண்டுபிடிப்புகள் மற்றும் அறிவியல் விழிப்புணர்வை உருவாக்கும் மன்றம்.",
    description_en: "Cultivating scientific inquiry, experimental research, environmental studies, and scientific innovations.",
    activities_ta: ["ஆண்டு விஞ்ஞானக் கண்காட்சி", "ஆய்வுகூட பரிசோதனைப் பட்டறைகள்", "சுற்றாடல் பாதுகாப்பு செயல்திட்டங்கள்"],
    activities_en: ["Annual Science Exhibition", "Laboratory practical workshops", "Environmental conservation projects"],
    icon: "FlaskConical",
  },
  {
    id: "club-maths",
    name_ta: "கணித மன்றம்",
    name_en: "Mathematics Club",
    category: "Mathematics",
    description_ta: "கணித சிந்தனை, தர்க்க ரீதியான பகுப்பாய்வு மற்றும் கணிதப் புதிர்களைத் தீர்க்கும் திறன்களை மாணவர்களிடையே வளர்க்கும் மன்றம்.",
    description_en: "Enhancing analytical problem-solving, mathematical Olympiad preparation, and logic-based learning.",
    activities_ta: ["கணித ஒலிம்பியாட் பயிற்சிகள்", "கணித புதிர்கள் & வினாடி வினாப் போட்டிகள்", "கணித மாதிரிகள் கண்காட்சி"],
    activities_en: ["Mathematical Olympiad coaching", "Math puzzles and logic quiz challenges", "Geometric model exhibitions"],
    icon: "Calculator",
  },
];

export const mockSports: SportsDiscipline[] = [
  {
    id: "sport-football",
    name_ta: "உதைபந்தாட்டம் (Football)",
    name_en: "Football",
    description_ta: "பாடசாலையின் மிகச் சிறப்புமிக்க விளையாட்டு. 19 வயதுக்குட்பட்ட வடமேல் மாகாண சம்பியன் கிண்ணத்தை தொடர்ச்சியாக 3 முறை வென்றுள்ளோம்.",
    description_en: "The pride of our sporting heritage. Reigning North Western Province Under-19 Football Champions for three consecutive years.",
    achievements_ta: "வடமேல் மாகாண தங்கப் பதக்கம் (2025, 2024, 2023)",
    achievements_en: "North Western Provincial Gold Medallists (2025, 2024, 2023)",
    imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sport-athletics",
    name_ta: "தடகள மெய்வல்லுனர் (Athletics)",
    name_en: "Track & Field Athletics",
    description_ta: "100m, 200m, 400m, அஞ்சலோட்டங்கள், நீளம் பாய்தல், உயரம் பாய்தல் போட்டிகளில் அகில இலங்கை மட்ட சாதனைகள்.",
    description_en: "Sprinting, middle distance, hurdles, and field events producing several national school record holders.",
    achievements_ta: "அகில இலங்கை தடகள போட்டியில் 2 வெள்ளி, 3 வெண்கலம்",
    achievements_en: "All-Island School Games: 2 Silver, 3 Bronze Medals",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sport-cricket",
    name_ta: "துடுப்பாட்டம் (Cricket)",
    name_en: "Cricket",
    description_ta: "15, 17, 19 வயதுக்குட்பட்ட அணிகள் மாவட்ட பாடசாலைகள் லீக் போட்டிகளில் சிறப்பான ஆட்டத்தை வெளிப்படுத்தி வருகின்றன.",
    description_en: "Under-15, Under-17, and Under-19 squads competing fiercely in Sri Lanka Schools Cricket Division tournaments.",
    achievements_ta: "மாவட்ட மட்ட பாடசாலைகள் கிண்ண இறுதிச் சுற்றாளர்",
    achievements_en: "District Schools Trophy Finalists",
    imageUrl: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sport-badminton",
    name_ta: "பூப்பந்தாட்டம் (Badminton)",
    name_en: "Badminton",
    description_ta: "உள்ளக விளையாட்டரங்கில் இயங்கும் பூப்பந்தாட்ட பயிற்சி மையம் மூலம் மாகாண மட்ட வீரர்கள் உருவாக்கப்படுகின்றனர்.",
    description_en: "Indoor court training producing outstanding singles and doubles provincial champions.",
    achievements_ta: "மாகாண மட்ட இரட்டையர் பிரிவு சம்பியன்",
    achievements_en: "Provincial Schools Doubles Champions",
    imageUrl: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80",
  },
];

export const mockNotices: Notice[] = [];

export const mockEvents: SchoolEvent[] = [];

export const mockAchievements: Achievement[] = [];

export const mockGallery: GalleryItem[] = [
  {
    id: "gal-1",
    title_ta: "ஆண்டு இல்ல விளையாட்டுப் பெருவிழா",
    title_en: "Annual Inter-House Athletics Meet",
    category: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    photosCount: 4,
    photos: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80",
    ]
  },
  {
    id: "gal-2",
    title_ta: "முத்தமிழ் கலாசார கலை விழா",
    title_en: "Kalai Vizha Cultural Extravaganza",
    category: "Culture",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    photosCount: 4,
    photos: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    ]
  },
  {
    id: "gal-3",
    title_ta: "நவீன STEM & ரொபோடிக்ஸ் ஆய்வுகூடம்",
    title_en: "STEM Lab & Robotics Workshop",
    category: "Academics",
    imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    photosCount: 4,
    photos: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80",
    ]
  },
  {
    id: "gal-4",
    title_ta: "நவீன பாடசாலை நூலகம் & வாசகர் வட்டம்",
    title_en: "Modern School Library & Learning Hub",
    category: "Campus",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    photosCount: 4,
    photos: [
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    ]
  },
  {
    id: "gal-5",
    title_ta: "ஆண்டுப் பரிசளிப்பு விழா & கௌரவிப்பு",
    title_en: "Annual Prize Giving & Honours",
    category: "Ceremony",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    photosCount: 3,
    photos: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1200&q=80",
    ]
  },
  {
    id: "gal-6",
    title_ta: "பசுமை வளாகம் & வரலாற்று கட்டடங்கள்",
    title_en: "Scenic Campus Greenery & Heritage Halls",
    category: "Campus",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    photosCount: 4,
    photos: [
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    ]
  },
];

export const mockHouses: SchoolHouse[] = [
  {
    name_ta: "வள்ளுவர் இல்லம்",
    name_en: "Valluvar House",
    colorName_ta: "சிவப்பு",
    colorName_en: "Red",
    colorHex: "#DC2626",
    motto_ta: "ஒழுக்கமே உயர் விழுப்பம்",
    motto_en: "Virtue is the True Excellence",
    master_ta: "திரு. நா. வரதராஜன் (முதுநிலை ஆசிரியர்)",
    master_en: "Mr. N. Varatharajan (Senior Faculty)",
  },
  {
    name_ta: "பாரதி இல்லம்",
    name_en: "Bharathi House",
    colorName_ta: "நீலம்",
    colorName_en: "Blue",
    colorHex: "#2563EB",
    motto_ta: "ரௌத்திரம் பழகு, அறிவே சக்தி",
    motto_en: "Courage and Knowledge are Power",
    master_ta: "திருமதி. சா. பத்மினி (விஞ்ஞானப் பிரிவு தலைவர்)",
    master_en: "Mrs. S. Padmini (Head of Science)",
  },
  {
    name_ta: "கம்பர் இல்லம்",
    name_en: "Kambar House",
    colorName_ta: "பச்சை",
    colorName_en: "Green",
    colorHex: "#16A34A",
    motto_ta: "சொல்லின் செல்வம், எல்லையில்லா ஞானம்",
    motto_en: "Wealth of Words and Wisdom",
    master_ta: "திரு. பொ. கணேசமூர்த்தி (வர்த்தகப் பிரிவு)",
    master_en: "Mr. P. Ganeshamoorthy (Commerce Faculty)",
  },
];
