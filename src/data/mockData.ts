export interface Notice {
  id: string;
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
}

export interface SchoolEvent {
  id: string;
  slug: string;
  title_ta: string;
  title_en: string;
  eventDate: string;
  coverImage: string;
  summary_ta: string;
  summary_en: string;
  category: 'Academics' | 'Sports' | 'Co-Curricular';
  location_ta?: string;
  location_en?: string;
  article_ta?: string;
  article_en?: string;
  photos?: string[];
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
  schoolId: "05323",
  schoolType: "1C",
  landArea: "7.8 Acres",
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
  urgentTicker_ta: "2026 ஆம் கல்வியாண்டுக்கான மாணவர் சேர்க்கை ஆரம்பம் • க.பொ.த. உயர்தர கலை & வர்த்தகப் பிரிவு மாதிரி வினாத்தாள்கள் வெளியிடப்பட்டுள்ளன",
  urgentTicker_en: "Admissions Open for Academic Year 2026 • G.C.E. A/L Arts & Commerce Model Examination Papers are now available",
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
    description_ta: "மாணவர் எண்ணிக்கை அதிகரித்து, க.பொ.த. சாதாரண தரம் மற்றும் உயர்தர கலை, வர்த்தகப் பிரிவுகளுடன் கூடிய 1C வகை மகா வித்தியாலயமாக பரிணமித்தது.",
    description_en: "Upgraded to a 1C Type Tamil Maha Vidyalayam, introducing secondary education alongside G.C.E. A/L Arts and Commerce streams.",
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
    description_ta: "7.8 ஏக்கர் நிலப்பரப்பில் 22 இணை வகுப்பறைகள், 451 மாணவர்கள், 37 நிரந்தர ஆசிரியர்கள், அபிவிருத்தி உத்தியோகத்தர், பயிற்றுவிப்பாளர், சுறுசுறுப்பான பாடசாலை அபிவிருத்தி சங்கம் (SDS) மற்றும் பழைய மாணவர் சங்கம் (PPA) என்பவற்றுடன் கம்பீரமாக இயங்குகின்றது.",
    description_en: "A vibrant 1C institution spanning 7.8 acres with 22 parallel classes from Grade 1 to 13 (Arts & Commerce streams), 451 students, 37 faculty members, Development Officer, Sports Coach, active SDS, and PPA.",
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
    {
      title_ta: "சமூக முன்னேற்றம் (Progress)",
      title_en: "Progressive Society",
      desc_ta: "எதிர்கால சவால்களை வெல்லும் அர்ப்பணிப்புள்ள சமூகம்.",
      desc_en: "Dedicated to building an enlightened, progressive community.",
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
  summary_en: "Hail our Alma Mater Udappu! You who dwell as life, body, and soul, we bow to you with true love and virtues in our hearts. In the flourishing town of Udappu, you arose to banish darkness and radiate the golden light of learning as Tamil Maha Vidyalayam. Embracing mother tongue Tamil, English, and Sinhala, mastering sciences, arts, and commerce, guided by our respected principal, teachers, and parents, we achieve excellence in all disciplines and sing your praise: Long live Mother Vidyalayam!",
};

export const mockAcademicDivisions: AcademicDivision[] = [
  {
    id: "primary",
    title_ta: "ஆரம்பப் பிரிவு",
    title_en: "Primary Section",
    grades_ta: "தரம் 1 முதல் தரம் 5 வரை (7 இணை வகுப்புக்கள்)",
    grades_en: "Grades 1 to 5 (7 Parallel Classes)",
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
    grades_ta: "தரம் 6 முதல் தரம் 9 வரை (8 இணை வகுப்புக்கள்)",
    grades_en: "Grades 6 to 9 (8 Parallel Classes)",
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
    grades_ta: "தரம் 10 மற்றும் தரம் 11 (4 இணை வகுப்புக்கள்)",
    grades_en: "Grades 10 & 11 (4 Parallel Classes)",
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
    description_ta: "7.8 ஏக்கர் நிலப்பரப்பில் அமைந்துள்ள விசாலமான விளையாட்டு மைதானம், பார்வையாளர் அரங்கம் மற்றும் தடகள ஓடுதளம்.",
    description_en: "Spanning our 7.8-acre grounds, equipped with an athletic track, team sports pitches, and spectator pavilion.",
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

export const mockNotices: Notice[] = [
  {
    id: "notice-1",
    category: "Exam",
    title_ta: "2026 ஆம் ஆண்டுக்கான மூன்றாம் தவணைப் பரீட்சை நேர அட்டவணை",
    title_en: "Third Term Examination Timetable 2026",
    date: "2026-10-25",
    summary_ta: "தரம் 6 முதல் தரம் 11 வரையான அனைத்து வகுப்பு மாணவர்களுக்கான இறுதித் தவணைப் பரீட்சை எதிர்வரும் நவம்பர் 10 ஆம் திகதி ஆரம்பமாகவுள்ளது. முழுமையான பாட அட்டவணையைத் தரவிறக்கம் செய்யவும்.",
    summary_en: "The final term examinations for Grade 6 to 11 students will commence on November 10, 2026. Please download the detailed subject schedule below.",
  },
  {
    id: "notice-2",
    category: "Urgent",
    title_ta: "ஆண்டு இல்ல விளையாட்டுப் போட்டி திகதி மற்றும் இல்லப் பயிற்சிகள்",
    title_en: "Annual Inter-House Athletic Meet Date Announcement",
    date: "2026-10-22",
    summary_ta: "பாடசாலையின் ஆண்டு இல்ல விளையாட்டுப் போட்டி எதிர்வரும் பெப்ரவரி 12, 13 திகதிகளில் மைதானத்தில் விமரிசையாக நடைபெறும். இல்லப் பயிற்சிகள் நாளை முதல் மாலை 2.30 மணிக்கு ஆரம்பமாகும்.",
    summary_en: "The Annual Athletic Meet will take place on February 12th & 13th at the School Grounds. Daily house practices will begin tomorrow at 2:30 PM.",
    isUrgentTicker: true,
  },
  {
    id: "notice-3",
    category: "Holiday",
    title_ta: "தீபாவளிப் பண்டிகை விசேட விடுமுறை அறிவித்தல்",
    title_en: "Deepavali Festival Special School Holidays Notice",
    date: "2026-10-18",
    summary_ta: "தீபாவளிப் பண்டிகையை முன்னிட்டு ஒக்டோபர் 30 மற்றும் 31 ஆம் திகதிகளில் பாடசாலைக்கு விசேட விடுமுறை வழங்கப்பட்டுள்ளது. மீளவும் நவம்பர் 03 திங்கட்கிழமை பாடசாலை வழமைபோல் இயங்கும்.",
    summary_en: "School will be closed on October 30th and 31st for the Deepavali celebrations. Regular sessions will resume on Monday, November 3rd.",
  },
  {
    id: "notice-4",
    category: "General",
    title_ta: "2026 ஆம் கல்வியாண்டுக்கான தரம் 6 மற்றும் க.பொ.த. உயர்தர மாணவர் சேர்க்கை",
    title_en: "Grade 6 & G.C.E. Advanced Level Admissions Circular 2026",
    date: "2026-10-15",
    summary_ta: "2026 கல்வி ஆண்டுக்கான தரம் 6 மற்றும் உயர்தர விஞ்ஞான, கணித, வர்த்தக, கலை மற்றும் தொழினுட்ப பிரிவுகளுக்கான புதிய மாணவர் சேர்க்கை விண்ணப்பங்கள் இணையம் ஊடாகக் கோரப்படுகின்றன.",
    summary_en: "Applications are invited for admissions into Grade 6 and A/L Science, Mathematics, Commerce, Arts, and Engineering Technology streams for academic year 2026.",
  },
  {
    id: "notice-5",
    category: "Exam",
    title_ta: "க.பொ.த. உயர்தரப் பரீட்சைக்கான மாதிரி வினாத்தாள்கள் வெளியீடு",
    title_en: "G.C.E. A/L Model Examination Papers Release",
    date: "2026-10-10",
    summary_ta: "2026 க.பொ.த. உயர்தரப் பரீட்சைக்குத் தோற்றும் அனைத்து மாணவர்களுக்குமான மாதிரி வினாத்தாள்களும் வழிகாட்டல் விடைக் குறிப்புகளும் நூலகத்திலும் இணையதளத்திலும் தரவிறக்கத்திற்கு கிடைக்கின்றன.",
    summary_en: "Official model exam papers and marking schemes for all A/L streams have been released for self-evaluation. Download the papers or obtain hard copies at the library.",
  },
  {
    id: "notice-6",
    category: "Urgent",
    title_ta: "பெற்றோர் ஆசிரியர் சங்க பொதுக்கூட்டம் (PTA General Meeting)",
    title_en: "Parents-Teachers Association (PTA) Annual General Meeting",
    date: "2026-10-05",
    summary_ta: "பாடசாலையின் அபிவிருத்தி மற்றும் புதிய கட்டிட நிர்மாணங்கள் தொடர்பாக கலந்துரையாடுவதற்கான பெற்றோர் ஆசிரியர் சங்க பொதுக்கூட்டம் எதிர்வரும் சனிக்கிழமை காலை 9.00 மணிக்கு பிரதான மண்டபத்தில் நடைபெறும்.",
    summary_en: "The Annual General Meeting of the PTA will be held on Saturday at 9:00 AM at the Grand Assembly Hall. All parents and guardians are kindly requested to participate.",
  },
];

export const mockEvents: SchoolEvent[] = [
  {
    id: "event-1",
    slug: "annual-inter-house-sports-meet-2026",
    title_ta: "ஆண்டு இல்ல விளையாட்டுப் பெருவிழா 2026",
    title_en: "Annual Inter-House Sports & Athletic Meet 2026",
    eventDate: "2026-02-12",
    coverImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    summary_ta: "வள்ளுவர், பாரதி, கம்பர் இல்லங்களுக்கிடையிலான விறுவிறுப்பான மெய்வல்லுனர் போட்டிகள், கண்கவர் அணிவகுப்பு மற்றும் உடற்பயிற்சிக் கண்காட்சி.",
    summary_en: "High-octane track and field encounters between Valluvar, Bharathi, and Kambar houses with an inspiring ceremonial opening parade.",
    category: "Sports",
    location_ta: "பாடசாலை பிரதான மைதானம்",
    location_en: "School Main Sports Ground",
    article_ta: `பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் ஆண்டு இல்ல மெய்வல்லுனர் விளையாட்டுப் போட்டி பாடசாலை அதிபர் திரு. பூ. சுகந்தன் அவர்களின் தலைமையில் விமரிசையாக ஆரம்பமானது. புத்தளம் கல்வி வலயக் கல்விப் பணிப்பாளர் அவர்கள் பிரதம விருந்தினராகக் கலந்து கொண்டு ஒலிம்பிக் தீபத்தை ஏற்றி போட்டிகளை சம்பிரதாயபூர்வமாக ஆரம்பித்து வைத்தார்.

வள்ளுவர் (சிவப்பு), பாரதி (நீலம்), கம்பர் (பச்சை) ஆகிய மூன்று இல்லங்களின் வீர வீராங்கனைகளும் தத்தமது இல்லக் கொடிகளை ஏந்தி அணிவகுப்பு மரியாதையைச் செலுத்தினர். 100 மீற்றர், 200 மீற்றர், 400 மீற்றர், அஞ்சலோட்டம், நீளம் பாய்தல், குண்டு எறிதல் உள்ளிட்ட தடகளப் போட்டிகள் இரு நாட்கள் முழுவதும் விறுவிறுப்பாக நடைபெற்றன.

இறுதிப் புள்ளிகளின் அடிப்படையில் வள்ளுவர் இல்லம் 420 புள்ளிகளைப் பெற்று 2026 ஆம் ஆண்டின் சம்பியன் கிண்ணத்தைத் தட்டிச் சென்றது. பாரதி இல்லம் இரண்டாம் இடத்தினையும், கம்பர் இல்லம் சிறந்த அணிவகுப்புக்கான விசேட விருதினையும் பெற்றுக்கொண்டன. நிறைவு விழாவில் வெற்றியாளர்களுக்கு தங்கப் பதக்கங்களும் வெற்றிக் கேடயங்களும் வழங்கிக் கௌரவிக்கப்பட்டன.`,
    article_en: `The Annual Inter-House Athletic Meet of P/Udappu Tamil Maha Vidyalayam concluded with resplendent grandeur under the patronage of Principal Mr. Poo. Suganthan. The Zonal Director of Education (Puttalam Education Zone) graced the occasion as the Chief Guest, unfurling the national flag and lighting the ceremonial Olympic flame.

Over two days of fierce, sportsmanship-driven athletic contests, students representing Valluvar (Red), Bharathi (Blue), and Kambar (Green) houses competed across track sprints, middle-distance events, relay races, high jump, long jump, and field throws.

Valluvar House emerged victorious with an aggregate of 420 points to lift the Overall Championship Trophy for 2026. Bharathi House finished as valiant runners-up, while Kambar House won the Best March Past and Drill Display accolade. Gold medals, honorary shields, and certificates were presented to all podium achievers during the valedictory session.`,
    highlightPhotos: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80"
    ],
    galleryPhotos: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80"
    ],
    morePhotosUrl: "https://photos.google.com"
  },
  {
    id: "event-2",
    slug: "tamil-literature-cultural-kalai-vizha",
    title_ta: "முத்தமிழ் இலக்கிய & கலாசார கலை விழா",
    title_en: "Kalai Vizha - Tamil Literary & Cultural Festival",
    eventDate: "2026-03-25",
    coverImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
    summary_ta: "மரபுவழி பரதநாட்டியம், நாடகங்கள், மாணவர் கவியரங்கம், மற்றும் பாரம்பரிய இசை நிகழ்ச்சிகள் அரங்கேறும் மாபெரும் முத்தமிழ் பெருவிழா.",
    summary_en: "A vibrant cultural showcase featuring traditional Bharatanatyam, theatrical dramas, youth poetry recitals, and classical Carnatic music.",
    category: "Co-Curricular",
    location_ta: "பாடசாலை கலையரங்கம்",
    location_en: "School Main Auditorium",
    article_ta: `எமது பாடசாலையின் தமிழ் சாகித்திய சங்கத்தின் ஏற்பாட்டில் வருடாந்த முத்தமிழ் கலை விழா கலாசார மண்டபத்தில் கோலாகலமாக அரங்கேறியது. இயல், இசை, நாடகம் ஆகிய முத்தமிழின் சிறப்பினைப் பறைசாற்றும் வண்ணம் மாணவர்களின் பல்வேறு கலைப்படைப்புகள் மேடையேற்றப்பட்டன.

பாடசாலை நாடகக் குழுவினால் மேடையேற்றப்பட்ட 'வீரபாண்டிய கட்டபொம்மன்' செவ்வியல் நாடகம் பார்வையாளர்களின் ஏகோபித்த பாராட்டினைப் பெற்றது. மாணவிகளின் குழு பரதநாட்டியம் மற்றும் பண்ணிசை அரங்கம் விழாவிற்கு ஆன்மீக மற்றும் கலாசாரப் பொலிவைச் சேர்த்தது. மாணவர் கவியரங்கில் சமூக விழுமியங்கள் மற்றும் தமிழ் மொழியின் பெருமை குறித்து மாணவர்கள் கவிதைகளை முழங்கினர்.

விழாவில் அகில இலங்கை தமிழ் தினப் போட்டிகளில் சாதனை படைத்த மாணவ மாணவியருக்கு சிறப்பு தங்கப் பதக்கங்களும் பாராட்டுச் சான்றிதழ்களும் வழங்கி கௌரவிக்கப்பட்டன.`,
    article_en: `The annual Kalai Vizha cultural festival organized by the Tamil Sahitya Literary Association unfolded with splendour at the School Auditorium, celebrating the tripartite virtues of classical Tamil literature, music, and theatrical arts.

The highlight of the festival was the historical drama staged by the senior drama troupe depicting the courage of freedom fighters, receiving a standing ovation from educators and parents alike. Classical Bharatanatyam ensembles and Carnatic vocal recitals enriched the stage with spiritual grace.

Distinguished writers and professors from the University of Jaffna attended the event and conferred awards upon students who triumphed in national level literary and oratory competitions.`,
    highlightPhotos: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
    ],
    galleryPhotos: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
    ],
    morePhotosUrl: "https://photos.google.com"
  },
  {
    id: "event-3",
    slug: "annual-science-robotics-ict-exhibition",
    title_ta: "நவீன விஞ்ஞான, ரொபோடிக்ஸ் & ICT புத்தாக்கக் கண்காட்சி",
    title_en: "Annual STEM, Robotics & AI Innovation Exhibition",
    eventDate: "2026-04-18",
    coverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    summary_ta: "எமது பள்ளி மாணவர்களினால் உருவாக்கப்பட்ட தானியங்கி ரோபோக்கள், ஸ்மார்ட் விவசாய முறைமைகள், செய்மதி மாதிரிகள் மற்றும் மொபைல் செயலிகளின் நேரடி செயல்விளக்கம்.",
    summary_en: "Live demonstrations of automated robots, smart irrigation models, satellite tracking, and innovative mobile applications built by students.",
    category: "Academics",
    location_ta: "விஞ்ஞான ஆய்வுகூட வளாகம்",
    location_en: "Science & Technology Complex",
    article_ta: `பாடசாலை விஞ்ஞான சங்கம் மற்றும் ICT மன்றம் இணைந்து நடாத்திய 'Science & AI Expo 2026' மூன்று தினங்கள் பாடசாலை விஞ்ஞான வளாகத்தில் நடைபெற்றது. 100 க்கும் மேற்பட்ட புத்தாக்க கண்டுபிடிப்புகள் இக்கண்காட்சியில் பொதுமக்களின் பார்வைக்கு வைக்கப்பட்டன.

தானாக நீர்பாய்ச்சும் விவசாய ரோபோ, ஆளில்லா வானூர்தி மாதிரி, சூரியசக்தி கார் மாதிரி, மற்றும் பாடசாலை மாணவர்களுக்கான கற்றல் மொபைல் செயலி என்பன பார்வையாளர்களைப் பெரிதும் கவர்ந்தன. பல பாடசாலைகளைச் சேர்ந்த ஆயிரக்கணக்கான மாணவர்கள் வருகை தந்து செயல்விளக்கங்களைக் கண்டு வியந்தனர்.

சிறந்த புத்தாக்கப் படைப்புகளை உருவாக்கிய இளம் விஞ்ஞானிகளுக்கு பதக்கங்களும் தொழில்நுட்ப உபகரணங்களும் பரிசாக வழங்கப்பட்டன.`,
    article_en: `The 'Science & AI Expo 2026' jointly organized by the Science Club and ICT Union featured over 100 inventive projects built entirely by students, attracting thousands of visitors from regional schools.

Demonstrations included automated precision agriculture bots, drone prototypes, renewable solar models, and mobile learning applications engineered in the school's robotics laboratory. The initiative aimed to inspire youth towards STEM leadership and technological invention.`,
    highlightPhotos: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
    ],
    galleryPhotos: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: "event-4",
    slug: "annual-prize-giving-ceremony",
    title_ta: "பாடசாலை ஆண்டுப் பரிசளிப்பு விழா",
    title_en: "Annual General Prize Giving Ceremony",
    eventDate: "2026-05-15",
    coverImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    summary_ta: "பொதுப் பரீட்சைகளில் தேசிய மட்ட சாதனை படைத்த மாணவர்களுக்கும், விளையாட்டு மற்றும் இணைப்பாடங்களில் தடம் பதித்தவர்களுக்கும் தங்கப் பதக்கங்கள் வழங்கி கௌரவிப்பு.",
    summary_en: "Conferring gold medals, honorary crests, and merit certificates to all-island top scorers, athletics champions, and model student leaders.",
    category: "Academics",
    location_ta: "பிரதான மண்டபம்",
    location_en: "Grand Assembly Hall",
    article_ta: `பு/உடப்பு தமிழ் மகா வித்தியாலயத்தின் ஆண்டுப் பரிசளிப்பு விழா பிரதான மண்டபத்தில் அதிபர் திரு. பூ. சுகந்தன் அவர்களின் தலைமையில் விமரிசையாக இடம்பெற்றது. கடந்த கல்வி ஆண்டில் கல்வி, இணைப்பாடம் மற்றும் விளையாட்டுத் துறைகளில் அதிவிசேட சாதனைகளை நிலைநாட்டிய மாணவச் செல்வங்களுக்கு தங்கப்பதக்கங்களும் கௌரவச் சான்றிதழ்களும் வழங்கப்பட்டன.

க.பொ.த. உயர்தரப் பரீட்சையில் பல்கலைக்கழக தகைமை பெற்ற மாணவச் செல்வங்கள், சிதம்பரம் கணிதப் போட்டியில் பதக்கம் வென்ற மாணவர்கள் மற்றும் வலய, கோட்ட தடகளப் போட்டிகளில் சாதனை படைத்த வீர வீராங்கனைகள் இதன்போது விசேட விருதுகள் வழங்கி கௌரவிக்கப்பட்டனர்.`,
    article_en: `The Annual Prize Giving Ceremony of P/Udappu Tamil Maha Vidyalayam was held with great fanfare under the leadership of Principal Mr. Poo. Suganthan. Students who demonstrated academic distinction, moral virtue, and sporting glory over the preceding year were presented with honorary medals and certificates.

Special awards were conferred upon the G.C.E. Advanced Level batch with an 89% university qualification rate, medalists from the Chidambara Mathematics Competition, and champion athletes from the Zonal & Divisional meets.`,
    highlightPhotos: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
    ],
    galleryPhotos: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
    ],
    morePhotosUrl: "https://photos.google.com"
  },
];

export const mockAchievements: Achievement[] = [
  {
    id: "ach-1",
    title_ta: "வலய & கோட்ட மட்ட மெய்வல்லுனர் சாதனை - ஈட்டி எறிதல் தங்கப் பதக்கம்",
    title_en: "Zonal & Divisional Athletics Championship - Gold Medal in Javelin Throw",
    description_ta: "18 வயதுக்குட்பட்ட பிரிவில் செல்வி வி. தனுஜா ஈட்டி எறிதல் (Javelin Throw) போட்டியில் முதலாம் இடத்தினைப் பெற்று தங்கப் பதக்கம் வென்று பாடசாலைக்கு பெருமை சேர்த்துள்ளார்.",
    description_en: "Miss V. Thanuja secured 1st Place and a Gold Medal in the Under-18 Javelin Throw event at the Zonal & Divisional Athletic Meet 2025.",
    date: "2025-07-15",
    photos: [
      "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
    ],
    studentOrTeam_ta: "செல்வி. வி. தனுஜா (18 வயதுக்குட்பட்ட பிரிவு)",
    studentOrTeam_en: "Miss V. Thanuja (Under-18 Category)",
    competition_ta: "வலய & கோட்ட மட்ட மெய்வல்லுனர் விளையாட்டுப் போட்டி 2025",
    competition_en: "Zonal & Divisional Athletic Championship 2025",
    awardWon_ta: "ஈட்டி எறிதல் (Javelin Throw) - முதலாம் இடம் & தங்கப் பதக்கம்",
    awardWon_en: "1st Place Gold Medal (Under-18 Javelin Throw)",
    category: "Sports",
    year: 2025,
    photo: "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=600&q=80",
    highlightPhotos: [
      "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    id: "ach-2",
    title_ta: "கோட்ட மட்ட தடகளப் போட்டிகளில் 5 தங்கப் பதக்கங்கள் சாதனை",
    title_en: "Divisional Schools Athletic Meet - 5 Gold Medal Champions",
    description_ta: "வை. ஒகார்ஷா, ராகவி, விமேஷா & வி. விக்னேஷ் ஆகியோர் குண்டு எறிதல், நீளம் பாய்தல், 100m, உயரம் பாய்தல் மற்றும் தட்டு எறிதல் பிரிவுகளில் முதலாம் இடங்களை சுவீகரித்துள்ளனர்.",
    description_en: "Y. Ogarsha, Raagavi, Vimesha & V. Viknesh emerged as 1st Place Champions across Shot Put, Long Jump, 100m Sprint, High Jump and Discus Throw.",
    date: "2025-06-20",
    photos: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=600&q=80",
    ],
    studentOrTeam_ta: "வை. ஒகார்ஷா, ராகவி, விமேஷா & வி. விக்னேஷ்",
    studentOrTeam_en: "Y. Ogarsha, Raagavi, Vimesha & V. Viknesh",
    competition_ta: "கோட்ட மட்ட மெய்வல்லுனர் தடகளப் போட்டிகள் 2025",
    competition_en: "Divisional Schools Athletic Meet 2025",
    awardWon_ta: "குண்டு எறிதல், நீளம் பாய்தல், 100m, உயரம் பாய்தல் & தட்டு எறிதல் - முதலாம் இடச் சாம்பியன்கள்",
    awardWon_en: "1st Place Champions (Shot Put, Long Jump, 100m Sprint, High Jump & Discus Throw)",
    category: "Sports",
    year: 2025,
    photo: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
    highlightPhotos: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    id: "ach-3",
    title_ta: "வலய & கோட்ட மட்ட முப்பாய்ச்சல் சாம்பியன்ஷிப்",
    title_en: "Zonal & Divisional Triple Jump Championship",
    description_ta: "20 வயதுக்குட்பட்ட பிரிவில் செல்வி குபாலினி முப்பாய்ச்சல் (Triple Jump) போட்டியில் வலய மட்ட பதக்கத்தையும் கோட்ட மட்டத்தில் முதலாம் இடத்தையும் சுவீகரித்தார்.",
    description_en: "Miss Kubaalini clinched the Divisional 1st Place Trophy and Zonal Medal in the Under-20 Triple Jump event at the Zonal & Divisional Athletic Meet 2025.",
    date: "2025-05-18",
    photos: [
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
    ],
    studentOrTeam_ta: "செல்வி. குபாலினி (20 வயதுக்குட்பட்ட பிரிவு)",
    studentOrTeam_en: "Miss Kubaalini (Under-20 Category)",
    competition_ta: "வலய மற்றும் கோட்ட மட்ட தடகள விளையாட்டு விழா 2025",
    competition_en: "Zonal & Divisional Athletic Meet 2025",
    awardWon_ta: "முப்பாய்ச்சல் (Triple Jump) - வலய மட்ட பதக்கம் & கோட்ட மட்ட முதலாம் இடம்",
    awardWon_en: "Zonal Level Medalist & Divisional 1st Place Winner (Under-20 Triple Jump)",
    category: "Sports",
    year: 2025,
    photo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80",
    highlightPhotos: [
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    id: "ach-4",
    title_ta: "கோட்ட மட்ட தமிழ் மொழித்தினப் போட்டிகளில் முதலிட வெற்றிகள்",
    title_en: "Divisional Tamil Language Day Competitions - 1st Place Honors",
    description_ta: "எஸ். மிதுஷ்ணன், எம். தேஜிதா & ஐ. குபாலினி ஆகியோர் வாசித்தல், கட்டுரை மற்றும் கவிதை பிரிவுகளில் முதலாம் இடத்தினைப் பெற்று வலயப் போட்டிக்குத் தகுதி பெற்றுள்ளனர்.",
    description_en: "S. Midhushnan, M. Thejitha & I. Kubaalini won 1st Place accolades in Reading, Essay Writing & Poetry Recitation, qualifying for Zonal Competitions.",
    date: "2025-04-12",
    photos: [
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
    ],
    studentOrTeam_ta: "எஸ். மிதுஷ்ணன், எம். தேஜிதா & ஐ. குபாலினி",
    studentOrTeam_en: "S. Midhushnan, M. Thejitha & I. Kubaalini",
    competition_ta: "கோட்ட மட்ட தமிழ் மொழித்தினப் போட்டிகள் 2025",
    competition_en: "Divisional Tamil Language Day Competitions 2025",
    awardWon_ta: "வாசித்தல், கட்டுரை மற்றும் கவிதை பிரிவுகளில் முதலாம் இட வெற்றிகள்",
    awardWon_en: "1st Place Winners (Reading, Essay Writing & Poetry Recitation)",
    category: "Co-Curricular",
    year: 2025,
    photo: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=600&q=80",
    highlightPhotos: [
      "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    id: "ach-5",
    title_ta: "அகில இலங்கை சிதம்பரா கணிதப் போட்டியில் தேசிய மட்ட பதக்கங்கள்",
    title_en: "All-Island Chidambara Mathematics Competition - National Medals",
    description_ta: "என். கேசவர்ஷன், பி. ஒகார்ஷா, எம். கதுர்ஷா, எம்.எப். சல்ஹா & வி. சோபிகா ஆகியோர் தேசிய மட்ட கணித பதக்கங்கள் மற்றும் தகைமைச் சான்றிதழ்களை வென்றனர்.",
    description_en: "N. Kesavarshan, P. Ogarsha, M. Kathursha, M.F. Salha & V. Sobiha achieved National Level Medals & Merit Honors at the All-Island Chidambara Mathematics Competition.",
    date: "2025-03-10",
    photos: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    ],
    studentOrTeam_ta: "என். கேசவர்ஷன், பி. ஒகார்ஷா, எம். கதுர்ஷா, எம்.எப். சல்ஹா & வி. சோபிகா",
    studentOrTeam_en: "N. Kesavarshan, P. Ogarsha, M. Kathursha, M.F. Salha & V. Sobiha",
    competition_ta: "அகில இலங்கை சிதம்பரா கணிதப் போட்டி 2025",
    competition_en: "All-Island Chidambara Mathematics Competition 2025",
    awardWon_ta: "தேசிய மட்ட கணித பதக்கங்கள் மற்றும் தகைமைச் சான்றிதழ்கள்",
    awardWon_en: "National Level Medalists & Merit Honors in Chidambara Mathematics Competition",
    category: "Academics",
    year: 2025,
    photo: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
    highlightPhotos: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    ],
  },
  {
    id: "ach-6",
    title_ta: "க.பொ.த. உயர்தரப் பொதுப் பரீட்சை - 89% பல்கலைக்கழக தகைமை சாதனை",
    title_en: "G.C.E. Advanced Level - 89% University Entrance Qualification",
    description_ta: "க.பொ.த. உயர்தரப் பிரிவில் தோற்றிய மாணவர்களில் 89% மாணவர்கள் பல்கலைக்கழக தகைமை பெற்றுள்ளதுடன் புவியியல், இந்து நாகரிகம், சித்திரம், நாடகத்தில் 100% சித்தி பதிவு செய்யப்பட்டுள்ளது.",
    description_en: "Our G.C.E. A/L cohort achieved an outstanding 89% University Entrance qualification rate, with 100% pass rates in Geography, Hindu Civilization, Art, and Drama.",
    date: "2025-01-25",
    photos: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80",
    ],
    studentOrTeam_ta: "க.பொ.த. உயர்தர மாணவர் அணி (2024/2025)",
    studentOrTeam_en: "G.C.E. Advanced Level Batch (2024/2025)",
    competition_ta: "க.பொ.த. உயர்தரப் பொதுப் பரீட்சை",
    competition_en: "G.C.E. Advanced Level National Examinations",
    awardWon_ta: "89% பல்கலைக்கழக தகைமை & புவியியல், இந்து நாகரிகம், சித்திரம், நாடகத்தில் 100% சித்தி",
    awardWon_en: "89% University Entrance Qualification with 100% Pass Rate in Geography, Hindu Civilization, Art & Drama",
    category: "Academics",
    year: 2025,
    photo: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
    highlightPhotos: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80",
    ],
  },
];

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
