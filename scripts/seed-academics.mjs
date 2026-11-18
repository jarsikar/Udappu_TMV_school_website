#!/usr/bin/env node

/**
 * scripts/seed-academics.mjs
 *
 * Populates all 25 Academics documents into Sanity CMS:
 *   - 1 academicsPage (Hero titles & subtitles)
 *   - 4 academicDivision (Primary, Junior Secondary, O/L, A/L)
 *   - 10 schoolFacility (Science Lab, ICT, Library, English, Aesthetics, Hall, etc.)
 *   - 6 schoolClub (Kala, Social Science, Commerce, English, Science, Maths)
 *   - 4 schoolSport (Football, Athletics, Cricket, Badminton)
 *
 * Usage:
 *   node scripts/seed-academics.mjs
 *   SANITY_API_TOKEN="your-write-token" node scripts/seed-academics.mjs
 */

import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';

// 1. Try reading SANITY_API_TOKEN from .env.local if not already in process.env
let token = process.env.SANITY_API_TOKEN;
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '2x82k58u';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

if (!token && fs.existsSync('.env.local')) {
  const envContent = fs.readFileSync('.env.local', 'utf-8');
  for (const line of envContent.split('\n')) {
    const match = line.match(/^\s*SANITY_API_TOKEN\s*=\s*["']?([^"'\r\n]+)["']?/);
    if (match) {
      token = match[1].trim();
      break;
    }
  }
}

if (!token) {
  console.log('⚠️  SANITY_API_TOKEN is not set in environment or .env.local.');
  console.log('ℹ️  You can still load all default data in 1 click directly in Sanity Studio (/admin)');
  console.log('   using the green "📥 Load Current Academics Data" button in the Academics top action bar.');
  console.log('   Or run: SANITY_API_TOKEN="<token>" node scripts/seed-academics.mjs\n');
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: false,
  token,
});

const DEFAULT_ACADEMICS_DATA = {
  heroTitleTa: 'கல்விப் பிரிவுகள் & வளாக வசதிகள்',
  heroTitleEn: 'Academic Streams & Campus Facilities',
  heroSubtitleTa:
    'ஆரம்பப் பிரிவு முதல் க.பொ.த. உயர்தரப் பிரிவுகள் வரையான உயர்தரக் கல்விச் சூழல் மற்றும் நவீன வசதிகள்.',
  heroSubtitleEn:
    'Comprehensive collegiate curriculum from Primary through Advanced Level alongside world-class learning infrastructure.',
  sections: [
    {
      titleTa: 'ஆரம்பப் பிரிவு',
      titleEn: 'Primary Section',
      gradeBadgeTa: 'தரம் 1 முதல் தரம் 5 வரை',
      gradeBadgeEn: 'Grades 1 to 5',
      descriptionTa:
        'செயற்பாடு வழி கற்றல், விளையாட்டு முறை, மொழித்திறன் மற்றும் கணித அடிப்படைகளை மகிழ்ச்சியான சூழலில் கற்றுக்கொடுக்கின்றோம். 158 மாணவர்கள் கல்வி பயில்கின்றனர். தரம் 5 புலமைப்பரிசில் பரீட்சையில் 79% மாணவர்கள் 70 க்கும் அதிகமான புள்ளிகளைப் பெற்று சிறந்து விளங்குகின்றனர்.',
      descriptionEn:
        'Activity-based, joyful foundational learning nurturing numeracy, literacy, and environmental skills for 158 young students across 7 parallel classes. Impressive 79% of students score above 70 marks in the Grade 5 Scholarship Examination.',
      subjectsTa: [
        'தமிழ் மொழி',
        'ஆங்கிலம்',
        'கணிதம்',
        'சுற்றாடல் சார் செயற்பாடுகள்',
        'சமயக் கல்வி (சைவநெறி / இஸ்லாம்)',
        'சித்திரம் & அழகியல்',
      ],
      subjectsEn: [
        'Tamil Language',
        'English',
        'Mathematics',
        'Environmental Studies',
        'Religious Studies (Saivaism / Islam)',
        'Art & Aesthetics',
      ],
    },
    {
      titleTa: 'இடைநிலைப் பிரிவு',
      titleEn: 'Junior Secondary',
      gradeBadgeTa: 'தரம் 6 முதல் தரம் 9 வரை',
      gradeBadgeEn: 'Grades 6 to 9',
      descriptionTa:
        '181 மாணவர்கள் கல்வி பயிலும் இடைநிலைப் பிரிவில் விஞ்ஞான ஆய்வுகூட பரிசோதனைகள், தகவல் தொடர்பாடல் தொழினுட்பம், நடைமுறை கணிதம் மற்றும் இரண்டாம் மொழிக் கல்வி என்பன பலப்படுத்தப்படுகின்றன.',
      descriptionEn:
        'Dedicated academic development for 181 students across 8 parallel classes, strengthening analytical inquiry, foundational science experiments, bilingual literacy, and ICT skills.',
      subjectsTa: [
        'முதலாம் மொழி (தமிழ்)',
        'ஆங்கிலம்',
        'விஞ்ஞானம்',
        'கணிதம்',
        'வரலாறு',
        'புவியியல்',
        'குடிமைக்கல்வி',
        'நடைமுறை தொழினுட்பத் திறன்',
        'தகவல் தொடர்பாடல் (ICT)',
        'சுகாதாரமும் உடற்கல்வியும்',
      ],
      subjectsEn: [
        'First Language (Tamil)',
        'English',
        'Science',
        'Mathematics',
        'History',
        'Geography',
        'Civics',
        'Practical & Technical Skills',
        'ICT',
        'Health & Physical Education',
      ],
    },
    {
      titleTa: 'சாதாரண தரப் பிரிவு (O/L)',
      titleEn: 'Senior Secondary (G.C.E. O/L)',
      gradeBadgeTa: 'தரம் 10 மற்றும் தரம் 11',
      gradeBadgeEn: 'Grades 10 & 11',
      descriptionTa:
        '78 மாணவர்கள் க.பொ.த. சாதாரண தரப் பரீட்சைக்குத் தயாராகும் வகையில் தீவிர மாதிரி வினாத்தாள் பயிற்சிகள், சிறப்புக் கருத்தரங்குகள் மற்றும் வழிகாட்டல் வகுப்புகள் முன்னெடுக்கப்படுகின்றன.',
      descriptionEn:
        'Rigorous academic coaching for 78 students across 4 parallel classes preparing for the national G.C.E. O/L exams with comprehensive syllabus coverage and seminar series.',
      subjectsTa: [
        'தமிழ்',
        'கணிதம்',
        'விஞ்ஞானம்',
        'வரலாறு',
        'ஆங்கிலம்',
        'சைவநெறி / இஸ்லாம்',
        'வணிகக் கல்வியும் கணக்கீடும்',
        'புவியியல்',
        'இரண்டாம் மொழி (சிங்களம்)',
        'சித்திரம்',
        'தமிழ் இலக்கியம்',
        'நடனம்',
        'சுகாதாரமும் உடற்கல்வியும்',
      ],
      subjectsEn: [
        'Tamil',
        'Mathematics',
        'Science',
        'History',
        'English',
        'Saivaism / Islam',
        'Commerce & Accounting',
        'Geography',
        'Second Language Sinhala',
        'Art',
        'Tamil Literature',
        'Dancing',
        'Health & Physical Education',
      ],
    },
    {
      titleTa: 'உயர்தரப் பிரிவு (G.C.E. A/L)',
      titleEn: 'Collegiate Section (G.C.E. A/L)',
      gradeBadgeTa: 'தரம் 12 மற்றும் தரம் 13 (கலை & வர்த்தகப் பிரிவுகள்)',
      gradeBadgeEn: 'Grades 12 & 13 (Arts & Commerce Streams)',
      descriptionTa:
        'பல்கலைக்கழக பிரவேசத்தை இலக்காகக் கொண்ட கலை மற்றும் வர்த்தகப் பிரிவுகள் இயங்குகின்றன. கலைப்பிரிவில் 89% மாணவர்கள் பல்கலைக்கழக தகைமை பெற்று வரலாறு படைத்துள்ளனர்.',
      descriptionEn:
        'Providing structured Advanced Level instruction in Arts and Commerce streams, attaining an exceptional 89% university entrance qualification rate with standout results in Arts subjects.',
      subjectsTa: [
        'கலைப் பிரிவு (Arts Stream): புவியியல், அரசறிவியல், இந்து நாகரிகம், சித்திரம், நாடகமும் அரங்கியலும் (89% பல்கலைக்கழக தகைமை)',
        'வர்த்தகப் பிரிவு (Commerce Stream): வணிகக் கல்வி, கணக்கீடு, பொருளியல்',
        'பொதுப் பாடங்கள்: பொது ஆங்கிலம் & தகவல் தொழினுட்பம் (GIT)',
      ],
      subjectsEn: [
        'Arts Stream: Geography, Political Science, Hindu Civilization, Art, Drama & Theatre (89% University Qualification Rate)',
        'Commerce Stream: Business Studies, Accounting, Economics',
        'Common Curriculum: General English & General Information Technology (GIT)',
      ],
    },
  ],
  facilities: [
    {
      _key: 'fac-science-labs',
      nameTa: 'விஞ்ஞான ஆய்வுகூடம் (Science Lab - O/L)',
      nameEn: 'Science Laboratory (O/L Practical Unit)',
      tagTa: 'செய்முறை அலகு',
      tagEn: 'Practical Unit',
      descriptionTa:
        'க.பொ.த. சாதாரண தர மாணவர்களுக்கான செய்முறை பரிசோதனை வசதிகளுடன் கூடிய விஞ்ஞான ஆய்வுகூடம்.',
      descriptionEn:
        'Fully equipped practical science laboratory tailored for G.C.E. Ordinary Level experiments and scientific observation.',
      featuresTa: [
        'நுண்ணோக்கிகள் & அளவீட்டுக் கருவிகள்',
        'பாதுகாப்பான பரிசோதனை மேசைகள்',
        'இரசாயன மற்றும் தாவரவியல் மாதிரிகள்',
      ],
      featuresEn: [
        'Optical microscopes & measuring instruments',
        'Safety experiment workstations',
        'Chemical and botanical study specimens',
      ],
    },
    {
      _key: 'fac-ict-center',
      nameTa: 'கணினி அலகு (Computer Unit / ICT Lab)',
      nameEn: 'Computer Unit (ICT Laboratory)',
      tagTa: 'தொழினுட்ப மையம்',
      tagEn: 'Digital Lab',
      descriptionTa:
        'நவீன கணினிகள் மற்றும் அதிவேக இணைய இணைப்புடன் கூடிய பாடசாலை கணினி தொழினுட்ப ஆய்வு மையம்.',
      descriptionEn:
        'Dedicated computer laboratory offering digital literacy, GIT syllabus modules, and computer applications for students.',
      featuresTa: [
        'நவீன கணினி பணித்தளங்கள்',
        'இணைய வசதி & மல்டிமீடியா வழிகாட்டல்',
        'தகவல் தொழினுட்ப செய்முறை வகுப்புகள்',
      ],
      featuresEn: [
        'Modern computer workstations',
        'Internet access & multimedia projector',
        'Practical ICT & GIT curriculum training',
      ],
    },
    {
      _key: 'fac-library',
      nameTa: 'பாடசாலை நூலகம் (School Library)',
      nameEn: 'School Library & Reading Resource Center',
      tagTa: 'வாசிப்பு மையம்',
      tagEn: 'Resource Center',
      descriptionTa:
        'ஆயிரக்கணக்கான பாடப்புத்தகங்கள், பொது அறிவு நூல்கள், பருவ இதழ்கள் மற்றும் அமைதியான வாசிப்பு வசதிகள்.',
      descriptionEn:
        'A rich repository of curriculum reference books, literary works, encyclopedias, and a tranquil student reading environment.',
      featuresTa: [
        'அமைதியான வாசிப்பு மண்டபம்',
        'பாடசாலை பாடத்திட்ட குறிப்பு நூல்கள்',
        'தினசரி பத்திரிகைகள் & சஞ்சிகைகள்',
      ],
      featuresEn: [
        'Peaceful reading room',
        'Curriculum reference textbooks',
        'Daily newspapers & educational magazines',
      ],
    },
    {
      _key: 'fac-english-unit',
      nameTa: 'ஆங்கில மொழி அலகு (English Unit)',
      nameEn: 'English Language Activity Unit',
      tagTa: 'மொழிப் பிரிவு',
      tagEn: 'Language Unit',
      descriptionTa:
        'மாணவர்களின் ஆங்கில மொழிப் பேச்சு, வாசிப்பு மற்றும் தகவல் பரிமாற்றத் திறன்களை மேம்படுத்தும் சிறப்பு அலகு.',
      descriptionEn:
        'Dedicated English activity unit focusing on communicative English, speech training, vocabulary, and oratory development.',
      featuresTa: [
        'ஒலி-ஒளி கற்றல் சாதனங்கள்',
        'ஆங்கில மொழி உரையாடல் பயிற்சிகள்',
        'ஆங்கில நாடக & விவாதப் பட்டறைகள்',
      ],
      featuresEn: [
        'Audio-visual language tools',
        'Spoken English conversation sessions',
        'English drama & debate workshops',
      ],
    },
    {
      _key: 'fac-aesthetics',
      nameTa: 'நடனம் & அழகியல் அரங்கம் (Dance & Aesthetics Room)',
      nameEn: 'Dance & Aesthetics Studio',
      tagTa: 'கலை அரங்கம்',
      tagEn: 'Creative Studio',
      descriptionTa:
        'பாரம்பரிய பரதநாட்டியம், நாடகம், பண்ணிசை மற்றும் சித்திரக் கலை பயிற்சிகளுக்கான விசேட அரங்கம்.',
      descriptionEn:
        'Spacious aesthetic hall dedicated to Bharatanatyam dance rehearsals, traditional theatre arts, and creative expressions.',
      featuresTa: [
        'நாட்டியப் பயிற்சி மேடை & கண்ணாடிகள்',
        'பாரம்பரிய இசைக்கருவிகள்',
        'நாடகப் பயிற்சி வசதிகள்',
      ],
      featuresEn: [
        'Mirrored dance floor & rehearsal stage',
        'Traditional musical instruments',
        'Drama & theatre practice facilities',
      ],
    },
    {
      _key: 'fac-main-hall',
      nameTa: 'பிரதான மண்டபம் (Main Assembly Hall)',
      nameEn: 'Main School Assembly Hall',
      tagTa: 'பொது அரங்கம்',
      tagEn: 'Auditorium',
      descriptionTa:
        'பாடசாலை காலை ஆராதனை, பரிசளிப்பு விழா, கலை நிகழ்வுகள் மற்றும் பெற்றோர் கூட்டங்கள் நடைபெறும் விசாலமான மண்டபம்.',
      descriptionEn:
        'Grand multipurpose hall hosting morning assemblies, prize givings, cultural festivals, and community gatherings.',
      featuresTa: [
        'மேடை & நவீன ஒலி பெருக்கி கட்டமைப்பு',
        'பெரிய அமர்வு வசதி',
        'நிகழ்வு அலங்கார ஏற்பாடுகள்',
      ],
      featuresEn: [
        'Elevated performance stage with PA system',
        'Large student seating capacity',
        'Event staging and presentation facilities',
      ],
    },
    {
      _key: 'fac-two-story',
      nameTa: 'இரு மாடிக் கட்டடத் தொகுதி (Two-Story Classroom Block)',
      nameEn: 'Two-Story Classroom Complex',
      tagTa: 'கற்றல் கட்டடம்',
      tagEn: 'Classroom Block',
      descriptionTa:
        'நவீன காற்றோட்ட வசதிகளுடன் கூடிய வகுப்பறைகள் அமைந்த முதன்மை கற்றல் கட்டடத் தொகுதி.',
      descriptionEn:
        'Modern two-story educational facility providing airy, well-lit classrooms for secondary and collegiate students.',
      featuresTa: [
        'காற்றோட்டமான விசாலமான வகுப்பறைகள்',
        'மாணவர் கரும்பலகை & மேசை வசதிகள்',
        'பாதுகாப்பான மாடிப் படிக்கட்டுகள்',
      ],
      featuresEn: [
        'Spacious and well-ventilated classrooms',
        'Student desks and whiteboard fittings',
        'Safe multi-floor staircase design',
      ],
    },
    {
      _key: 'fac-sports',
      nameTa: 'விளையாட்டுப் பிரிவு & ஓடுதள மைதானம் (Sports Unit & Athletic Grounds)',
      nameEn: 'Sports Unit, Pavilion & Athletic Track Playground',
      tagTa: 'விளையாட்டு வளாகம்',
      tagEn: 'Sports Grounds',
      descriptionTa:
        '7.8 ஏக்கர் நிலப்பரப்பில் அமைந்துள்ள விசாலமான விளையாட்டு மைதானம், பார்வையாளர் அரங்கம் மற்றும் தடகள ஓடுதளம்.',
      descriptionEn:
        'Spanning our 7.8-acre grounds, equipped with an athletic track, team sports pitches, and spectator pavilion.',
      featuresTa: [
        'தடகள ஓடுதளம் & உதைபந்தாட்ட களம்',
        'பார்வையாளர் அரங்கம் (Pavilion)',
        'விளையாட்டு உபகரணப் பிரிவு & உடற்பயிற்சிக் களம்',
      ],
      featuresEn: [
        'Athletic running track & football ground',
        'Covered spectator pavilion',
        'Sports equipment store and fitness field',
      ],
    },
    {
      _key: 'fac-children-park',
      nameTa: "சிறுவர் பூங்கா (Children's Primary Park)",
      nameEn: "Children's Primary Play Park",
      tagTa: 'ஆரம்பப் பூங்கா',
      tagEn: 'Primary Park',
      descriptionTa:
        'ஆரம்பப் பிரிவு மாணவர்களின் மகிழ்ச்சியான உடல் வளர்ச்சிக்கும் விளையாட்டுக்கும் ஏற்ற பாதுகாப்பான விளையாட்டுப் பூங்கா.',
      descriptionEn:
        'Safe and colorful recreational play area featuring swings and slides designed for primary school students.',
      featuresTa: [
        'ஊஞ்சல், சறுக்கு மரம் மற்றும் விளையாட்டு உபகரணங்கள்',
        'பசுமையான பாதுகாப்பான சூழல்',
        'ஆரம்பப் பிரிவு விளையாட்டுப் பகுதி',
      ],
      featuresEn: [
        'Swings, slides, and outdoor playsets',
        'Safe fenced green play area',
        'Dedicated recreational space for Grades 1–5',
      ],
    },
    {
      _key: 'fac-kovil-mandapam',
      nameTa: 'விநாயகர் ஆலயம் & சரஸ்வதி மண்டபம் (Vinayagar Kovil & Saraswathi Mandapam)',
      nameEn: 'Vinayagar Kovil & Saraswathi Mandapam',
      tagTa: 'ஆன்மீக மையம்',
      tagEn: 'Sanctuary',
      descriptionTa:
        'பாடசாலை வளாகத்தினுள் அமைந்துள்ள அருள்மிகு விநாயகர் ஆலயம் மற்றும் கலைவாணி சரஸ்வதி தேவி வழிபாட்டு மண்டபம்.',
      descriptionEn:
        'Sacred campus shrine of Lord Vinayagar and Saraswathi Devi Mandapam for daily spiritual devotion and blessings.',
      featuresTa: [
        'தினசரி காலை ஆராதனை வழிபாடுகள்',
        'நவராத்திரி & சரஸ்வதி பூஜை விசேட விழாக்கள்',
        'ஆன்மீக அமைதியான சூழல்',
      ],
      featuresEn: [
        'Daily morning devotional prayers',
        'Annual Navarathri & Saraswathi Pooja celebrations',
        'Tranquil spiritual sanctuary for student peace',
      ],
    },
  ],
  clubs: [
    {
      _key: 'club-kala',
      nameTa: 'கலா மன்றம்',
      nameEn: 'Arts & Cultural Club (Kala Mandram)',
      categoryTa: 'கலை & கலாச்சாரம்',
      categoryEn: 'Arts & Culture',
      descriptionTa:
        'மாணவர்களின் நாட்டியம், சங்கீதம், நாடகம் மற்றும் பாரம்பரிய கலைத்திறன்களை பேணி வளர்க்கும் கலாசார மன்றம்.',
      descriptionEn:
        'Fostering traditional music, dance, theatre, and indigenous artistic expressions among students.',
      activitiesTa: ['ஆண்டு கலை விழா & நாடக அரங்கேற்றம்', 'பாரம்பரிய இசைக் கச்சேரி', 'நாடகப் பட்டறை & மேடை நாடகங்கள்'],
      activitiesEn: [
        'Annual Kalai Vizha cultural showcase',
        'Traditional Carnatic & instrumental music concerts',
        'Drama and stage performance workshops',
      ],
    },
    {
      _key: 'club-social-science',
      nameTa: 'சமூக விஞ்ஞான மன்றம்',
      nameEn: 'Social Science Club',
      categoryTa: 'சமூக அறிவியல்',
      categoryEn: 'Social Sciences',
      descriptionTa:
        'வரலாறு, புவியியல், குடியியல் மற்றும் சமூக விழுமியங்கள் குறித்த விழிப்புணர்வை மாணவர்களிடையே மேம்படுத்தும் மன்றம்.',
      descriptionEn:
        'Enhancing student understanding of history, geography, civic awareness, and social studies.',
      activitiesTa: ['வரலாற்று களப்பயணங்கள்', 'சமூக விழிப்புணர்வு கருத்தரங்குகள்', 'வரைபட வாசிப்பு & புவியியல் ஆய்வுகள்'],
      activitiesEn: [
        'Historical field trips & archaeological visits',
        'Civic and social awareness seminars',
        'Geography mapping and quiz competitions',
      ],
    },
    {
      _key: 'club-commerce',
      nameTa: 'வணிக மன்றம்',
      nameEn: 'Commerce Club',
      categoryTa: 'வணிகம்',
      categoryEn: 'Commerce',
      descriptionTa:
        'வணிகக் கல்வி, கணக்கியல், பொருளியல் மற்றும் இளம் தொழில்முனைவோர் திறன்களை மாணவர்களிடையே ஊக்குவிக்கும் மன்றம்.',
      descriptionEn:
        'Promoting business education, accounting principles, economics, and entrepreneurial skills.',
      activitiesTa: ['வணிக தின விழா (Commerce Day)', 'இளம் தொழில்முனைவோர் சந்தை', 'கணக்கியல் வினாடி வினாப் போட்டிகள்'],
      activitiesEn: [
        'Commerce Day celebrations',
        'Young entrepreneurs mini-market',
        'Accounting and business quizzes',
      ],
    },
    {
      _key: 'club-english',
      nameTa: 'ஆங்கில மன்றம்',
      nameEn: 'English Literary Club',
      categoryTa: 'மொழி & இலக்கியம்',
      categoryEn: 'Language & Literature',
      descriptionTa:
        'ஆங்கிலப் பேச்சு, எழுத்து, விவாதம் மற்றும் பொது மேடைப் பேச்சாற்றலை பயிற்றுவித்து ஆங்கில அறிவை வளர்க்கும் மன்றம்.',
      descriptionEn:
        'Developing English language proficiency, public speaking, creative writing, and inter-school debates.',
      activitiesTa: ['ஆங்கில விவாதப் போட்டிகள்', 'Spell Master & Scrabble போட்டிகள்', 'ஆங்கில நாடகப் பட்டறை'],
      activitiesEn: [
        'Inter-school debating',
        'Spelling Bee tournaments',
        'English drama & creative writing workshops',
      ],
    },
    {
      _key: 'club-science',
      nameTa: 'விஞ்ஞான மன்றம்',
      nameEn: 'Science Club',
      categoryTa: 'விஞ்ஞானம்',
      categoryEn: 'Science',
      descriptionTa:
        'விஞ்ஞான ஆய்வுகள், புத்தாக்க கண்டுபிடிப்புகள் மற்றும் அறிவியல் விழிப்புணர்வை உருவாக்கும் மன்றம்.',
      descriptionEn:
        'Cultivating scientific inquiry, experimental research, environmental studies, and scientific innovations.',
      activitiesTa: ['ஆண்டு விஞ்ஞானக் கண்காட்சி', 'ஆய்வுகூட பரிசோதனைப் பட்டறைகள்', 'சுற்றாடல் பாதுகாப்பு செயல்திட்டங்கள்'],
      activitiesEn: [
        'Annual Science Exhibition',
        'Laboratory practical workshops',
        'Environmental conservation projects',
      ],
    },
    {
      _key: 'club-maths',
      nameTa: 'கணித மன்றம்',
      nameEn: 'Mathematics Club',
      categoryTa: 'கணிதம்',
      categoryEn: 'Mathematics',
      descriptionTa:
        'கணித சிந்தனை, தர்க்க ரீதியான பகுப்பாய்வு மற்றும் கணிதப் புதிர்களைத் தீர்க்கும் திறன்களை மாணவர்களிடையே வளர்க்கும் மன்றம்.',
      descriptionEn:
        'Enhancing analytical problem-solving, mathematical Olympiad preparation, and logic-based learning.',
      activitiesTa: ['கணித ஒலிம்பியாட் பயிற்சிகள்', 'கணித புதிர்கள் & வினாடி வினாப் போட்டிகள்', 'கணித மாதிரிகள் கண்காட்சி'],
      activitiesEn: [
        'Mathematical Olympiad coaching',
        'Math puzzles and logic quiz challenges',
        'Geometric model exhibitions',
      ],
    },
  ],
  sports: [
    {
      _key: 'sport-football',
      nameTa: 'உதைபந்தாட்டம் (Football)',
      nameEn: 'Football',
      descriptionTa:
        'பாடசாலையின் மிகச் சிறப்புமிக்க விளையாட்டு. 19 வயதுக்குட்பட்ட வடமேல் மாகாண சம்பியன் கிண்ணத்தை தொடர்ச்சியாக 3 முறை வென்றுள்ளோம்.',
      descriptionEn:
        'The pride of our sporting heritage. Reigning North Western Province Under-19 Football Champions for three consecutive years.',
      achievementsTa: 'வடமேல் மாகாண தங்கப் பதக்கம் (2025, 2024, 2023)',
      achievementsEn: 'North Western Provincial Gold Medallists (2025, 2024, 2023)',
    },
    {
      _key: 'sport-athletics',
      nameTa: 'தடகள மெய்வல்லுனர் (Athletics)',
      nameEn: 'Track & Field Athletics',
      descriptionTa:
        '100m, 200m, 400m, அஞ்சலோட்டங்கள், நீளம் பாய்தல், உயரம் பாய்தல் போட்டிகளில் அகில இலங்கை மட்ட சாதனைகள்.',
      descriptionEn:
        'Sprinting, middle distance, hurdles, and field events producing several national school record holders.',
      achievementsTa: 'அகில இலங்கை தடகள போட்டியில் 2 வெள்ளி, 3 வெண்கலம்',
      achievementsEn: 'All-Island School Games: 2 Silver, 3 Bronze Medals',
    },
    {
      _key: 'sport-cricket',
      nameTa: 'துடுப்பாட்டம் (Cricket)',
      nameEn: 'Cricket',
      descriptionTa:
        '15, 17, 19 வயதுக்குட்பட்ட அணிகள் மாவட்ட பாடசாலைகள் லீக் போட்டிகளில் சிறப்பான ஆட்டத்தை வெளிப்படுத்தி வருகின்றன.',
      descriptionEn:
        'Under-15, Under-17, and Under-19 squads competing fiercely in Sri Lanka Schools Cricket Division tournaments.',
      achievementsTa: 'மாவட்ட மட்ட பாடசாலைகள் கிண்ண இறுதிச் சுற்றாளர்',
      achievementsEn: 'District Schools Trophy Finalists',
    },
    {
      _key: 'sport-badminton',
      nameTa: 'பூப்பந்தாட்டம் (Badminton)',
      nameEn: 'Badminton',
      descriptionTa:
        'உள்ளக விளையாட்டரங்கில் இயங்கும் பூப்பந்தாட்ட பயிற்சி மையம் மூலம் மாகாண மட்ட வீரர்கள் உருவாக்கப்படுகின்றனர்.',
      descriptionEn:
        'Indoor court training producing outstanding singles and doubles provincial champions.',
      achievementsTa: 'மாகாண மட்ட இரட்டையர் பிரிவு சம்பியன்',
      achievementsEn: 'Provincial Schools Doubles Champions',
    },
  ],
};

async function seed() {
  console.log('🚀 Seeding Academics into Sanity project:', projectId, 'dataset:', dataset);

  const heroPayload = {
    _id: 'academicsPage',
    _type: 'academicsPage',
    heroTitleTa: DEFAULT_ACADEMICS_DATA.heroTitleTa,
    heroTitleEn: DEFAULT_ACADEMICS_DATA.heroTitleEn,
    heroSubtitleTa: DEFAULT_ACADEMICS_DATA.heroSubtitleTa,
    heroSubtitleEn: DEFAULT_ACADEMICS_DATA.heroSubtitleEn,
  };

  const divisionIds = ['division-primary', 'division-junior', 'division-ol', 'division-al'];
  const divisionDocs = DEFAULT_ACADEMICS_DATA.sections.map((sec, idx) => ({
    _id: divisionIds[idx],
    _type: 'academicDivision',
    order: idx + 1,
    titleTa: sec.titleTa,
    titleEn: sec.titleEn,
    gradeBadgeTa: sec.gradeBadgeTa,
    gradeBadgeEn: sec.gradeBadgeEn,
    descriptionTa: sec.descriptionTa,
    descriptionEn: sec.descriptionEn,
    subjectsTa: sec.subjectsTa,
    subjectsEn: sec.subjectsEn,
  }));

  const facilityIdMap = {
    'fac-science-labs': 'facility-science-lab',
    'fac-ict-center': 'facility-ict',
    'fac-library': 'facility-library',
    'fac-english-unit': 'facility-english-unit',
    'fac-aesthetics': 'facility-aesthetics',
    'fac-main-hall': 'facility-main-hall',
    'fac-two-story': 'facility-two-story',
    'fac-sports': 'facility-sports',
    'fac-children-park': 'facility-children-park',
    'fac-kovil-mandapam': 'facility-kovil',
  };
  const facilityDocs = DEFAULT_ACADEMICS_DATA.facilities.map((fac, idx) => ({
    _id: facilityIdMap[fac._key] || `facility-${idx + 1}`,
    _type: 'schoolFacility',
    order: idx + 1,
    nameTa: fac.nameTa,
    nameEn: fac.nameEn,
    tagTa: fac.tagTa,
    tagEn: fac.tagEn,
    descriptionTa: fac.descriptionTa,
    descriptionEn: fac.descriptionEn,
    featuresTa: fac.featuresTa,
    featuresEn: fac.featuresEn,
  }));

  const clubIdMap = {
    'club-kala': 'club-kala',
    'club-social-science': 'club-social-science',
    'club-commerce': 'club-commerce',
    'club-english': 'club-english',
    'club-science': 'club-science',
    'club-maths': 'club-maths',
  };
  const clubDocs = DEFAULT_ACADEMICS_DATA.clubs.map((club, idx) => ({
    _id: clubIdMap[club._key] || `club-${idx + 1}`,
    _type: 'schoolClub',
    order: idx + 1,
    nameTa: club.nameTa,
    nameEn: club.nameEn,
    categoryTa: club.categoryTa,
    categoryEn: club.categoryEn,
    descriptionTa: club.descriptionTa,
    descriptionEn: club.descriptionEn,
    teacherInCharge: club.teacherInCharge,
    activitiesTa: club.activitiesTa,
    activitiesEn: club.activitiesEn,
  }));

  const sportIdMap = {
    'sport-football': 'sport-football',
    'sport-athletics': 'sport-athletics',
    'sport-cricket': 'sport-cricket',
    'sport-badminton': 'sport-badminton',
  };
  const sportDocs = DEFAULT_ACADEMICS_DATA.sports.map((sport, idx) => ({
    _id: sportIdMap[sport._key] || `sport-${idx + 1}`,
    _type: 'schoolSport',
    order: idx + 1,
    nameTa: sport.nameTa,
    nameEn: sport.nameEn,
    descriptionTa: sport.descriptionTa,
    descriptionEn: sport.descriptionEn,
    achievementsTa: sport.achievementsTa,
    achievementsEn: sport.achievementsEn,
  }));

  const allDocs = [heroPayload, ...divisionDocs, ...facilityDocs, ...clubDocs, ...sportDocs];
  console.log(`📦 Prepared ${allDocs.length} documents to write.`);

  try {
    const tx = client.transaction();
    for (const doc of allDocs) {
      tx.createOrReplace(doc);
    }
    const res = await tx.commit();
    console.log(`✅ Successfully committed ${res.results?.length ?? allDocs.length} documents!`);
  } catch (err) {
    console.error('❌ Failed to commit transaction:', err.message);
    process.exit(1);
  }
}

seed();
