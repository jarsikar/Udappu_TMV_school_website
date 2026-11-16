# School Website Architecture & Specification (ARCHITECTURE.md)

## 1. Project Overview
A modern, mobile-responsive, bilingual (Tamil & English) school website with an embedded Headless CMS (`/admin`) powered by Sanity.io so non-technical school staff can log in and publish notices, events, achievements, and photo galleries without touching code.

## 2. Tech Stack
- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS + Lucide React Icons
- **CMS & Admin Portal:** Sanity.io (`next-sanity`) mounted at `/admin`
- **Bilingual Support:** Client-side Language Context (`ta` | `en`) with `localStorage` persistence and instant toggle in the navigation bar.
- **Fallback Mode:** Built-in bilingual mock data (`src/data/mockData.ts`) so the website renders completely out-of-the-box before Sanity API keys are configured.

## 3. Design System & Color Palette (Maroon Theme)
- **Primary Color (School Maroon):** `#800020` (Tailwind custom shades: `maroon-800: #800020`, `maroon-900: #5A0016`, `maroon-700: #9B1B30`)
- **Accent Color (Academic Gold):** `#D4AF37` / `#F59E0B` (Used for achievement badges, CTA buttons, crest highlights, and active borders)
- **Backgrounds:** Warm Ivory `#FAF8F5` for alternating sections, Pure White `#FFFFFF` for cards
- **Text Colors:** Deep Slate `#1E293B` for body text, Muted Slate `#64748B` for dates/metadata
- **Typography:**
  - English: `Plus Jakarta Sans` or `Inter` (Google Fonts)
  - Tamil: `Noto Sans Tamil` (Google Fonts) for clean, legible Tamil script rendering across mobile and desktop.

## 4. Bilingual Strategy (Tamil & English)
- Default language: Tamil (`ta`) or English (`en`), switchable via a prominent `தமிழ் | EN` toggle button in the top navbar.
- All static UI labels (navigation links, buttons, section headers, footer text) are stored in a dictionary file `src/data/translations.ts`.
- All CMS documents store bilingual fields (`title_ta`, `title_en`, `summary_ta`, `summary_en`, etc.).
- **Smart Fallback Rule:** Create a helper function `getLocalized(item, field, lang)` that returns the selected language field, or automatically falls back to the other language if a teacher only typed the update in Tamil or only in English.

## 5. Sitemap & Page Structure
1. **Top Utility Bar & Sticky Navbar:**
   - Top Maroon strip: Scrolling Urgent Notice Ticker + School Phone/Email + `தமிழ் | EN` Language Switcher + `Staff Login (/admin)` link.
   - Main Navbar: School Logo/Crest + School Name (Tamil & English) + Links: Home, About Us, Academics & Co-Curricular, Notices, Events & News, Achievements, Gallery, Contact.
2. **Home Page (`/`):**
   - **Hero Section:** High-impact school campus image slider/banner with maroon gradient overlay, School Motto, Vision statement, and quick buttons ("View Notice Board", "Explore Our School").
   - **Quick Stats Counter Bar:** 4 stat cards (Years of Excellence, Total Students, Academic Staff, National/Provincial Awards).
   - **Principal's Welcome Card:** Photo of the Principal, bilingual message excerpt, name/qualifications, and link to `/about`.
   - **Split Feed — Notice Board & Upcoming Events:** Left column shows latest 4 Notices with category badges (`Urgent`, `Exam`, `Holiday`, `General`) and one-click PDF download; Right column shows latest 3 Events with cover photos.
   - **Hall of Achievements Section:** Grid of recent student achievements (O/L, A/L, Scholarship, Sports, Kalai Vizha) with gold badges.
   - **Campus Life Photo Strip:** Preview of recent photo gallery albums.
3. **About Us (`/about`):**
   - School History timeline, Vision & Mission, School Motto & Anthem (Tamil lyrics), Principal's full message, and School Houses (Illams).
4. **Academics & Co-Curricular (`/academics`):**
   - Grade divisions (Primary, Junior Secondary, Senior Secondary O/L & A/L Streams), Laboratories, Library, ICT Lab, Clubs & Societies, and Sports.
5. **Notice Board (`/notices`):**
   - Filterable by category (`All`, `Urgent`, `Exam`, `Holiday`, `General`) + Search bar + Direct PDF attachment view/download button.
6. **Events & News (`/events` and `/events/[slug]`):**
   - Card grid of school events and news articles. Clicking an event opens its full article page with complete text and photo gallery grid.
7. **Achievements (`/achievements`):**
   - Filterable by Year and Category (`All`, `Academics`, `Sports`, `Co-Curricular`) showcasing student/team photos, competition names, and awards won.
8. **Photo Gallery (`/gallery`):**
   - Visual albums organized by event with a lightbox modal when clicking photos.
9. **Contact Us (`/contact`):**
   - Address, phone numbers, email, office hours, interactive inquiry form, and embedded Google Map placeholder.

## 6. Sanity CMS Schemas (`src/sanity/schemaTypes/`)

### 6.1 `notice.ts` (Notice Board)
~~~typescript
import { defineField, defineType } from 'sanity'

export const noticeType = defineType({
  name: 'notice',
  title: 'Notice Board (அறிவித்தல்கள்)',
  type: 'document',
  fields: [
    defineField({ name: 'title_ta', title: 'Title (Tamil - தமிழ் தலைப்பு)', type: 'string', validation: r => r.required() }),
    defineField({ name: 'title_en', title: 'Title (English)', type: 'string' }),
    defineField({
      name: 'category',
      title: 'Category (வகை)',
      type: 'string',
      options: {
        list: [
          { title: 'Urgent (அவசரம்)', value: 'Urgent' },
          { title: 'Exam (பரீட்சை)', value: 'Exam' },
          { title: 'Holiday (விடுமுறை)', value: 'Holiday' },
          { title: 'General (பொது)', value: 'General' },
        ],
        layout: 'radio'
      },
      initialValue: 'General',
      validation: r => r.required()
    }),
    defineField({ name: 'date', title: 'Notice Date (திகதி)', type: 'date', validation: r => r.required() }),
    defineField({ name: 'summary_ta', title: 'Short Description (Tamil)', type: 'text', rows: 3 }),
    defineField({ name: 'summary_en', title: 'Short Description (English)', type: 'text', rows: 3 }),
    defineField({
      name: 'pdfAttachment',
      title: 'PDF Circular / Attachment (PDF ஆவணம்)',
      type: 'file',
      options: { accept: '.pdf,image/*' }
    }),
  ],
})
~~~

### 6.2 `event.ts` (Events & News)
~~~typescript
import { defineField, defineType } from 'sanity'

export const eventType = defineType({
  name: 'event',
  title: 'Events & News (நிகழ்வுகள் & செய்திகள்)',
  type: 'document',
  fields: [
    defineField({ name: 'title_ta', title: 'Event Title (Tamil - தமிழ் தலைப்பு)', type: 'string', validation: r => r.required() }),
    defineField({ name: 'title_en', title: 'Event Title (English)', type: 'string' }),
    defineField({ name: 'slug', title: 'URL Slug (Click Generate)', type: 'slug', options: { source: 'title_en', maxLength: 96 }, validation: r => r.required() }),
    defineField({ name: 'eventDate', title: 'Event Date (நிகழ்வு திகதி)', type: 'date', validation: r => r.required() }),
    defineField({ name: 'coverImage', title: 'Cover Image (முதன்மைப் படம்)', type: 'image', options: { hotspot: true }, validation: r => r.required() }),
    defineField({ name: 'summary_ta', title: 'Summary (Tamil - சுருக்கம்)', type: 'text', rows: 3 }),
    defineField({ name: 'summary_en', title: 'Summary (English)', type: 'text', rows: 3 }),
    defineField({ name: 'article_ta', title: 'Full Article (Tamil - முழு விபரம்)', type: 'text', rows: 8 }),
    defineField({ name: 'article_en', title: 'Full Article (English)', type: 'text', rows: 8 }),
    defineField({
      name: 'galleryPhotos',
      title: 'Event Gallery Photos (மேலதிக படங்கள்)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }]
    }),
  ],
})
~~~

### 6.3 `achievement.ts` (Achievements)
~~~typescript
import { defineField, defineType } from 'sanity'

export const achievementType = defineType({
  name: 'achievement',
  title: 'Achievements (சாதனைகள்)',
  type: 'document',
  fields: [
    defineField({ name: 'studentOrTeam_ta', title: 'Student / Team Name (Tamil - மாணவர்/குழு பெயர்)', type: 'string', validation: r => r.required() }),
    defineField({ name: 'studentOrTeam_en', title: 'Student / Team Name (English)', type: 'string' }),
    defineField({ name: 'competition_ta', title: 'Competition / Exam (Tamil - போட்டி/பரீட்சை)', type: 'string', validation: r => r.required() }),
    defineField({ name: 'competition_en', title: 'Competition / Exam (English)', type: 'string' }),
    defineField({ name: 'awardWon_ta', title: 'Award / Rank Won (Tamil - விருது/நிலை)', type: 'string', validation: r => r.required() }),
    defineField({ name: 'awardWon_en', title: 'Award / Rank Won (English)', type: 'string' }),
    defineField({
      name: 'category',
      title: 'Category (பிரிவு)',
      type: 'string',
      options: {
        list: [
          { title: 'Academics / Exams (கல்வி)', value: 'Academics' },
          { title: 'Sports (விளையாட்டு)', value: 'Sports' },
          { title: 'Arts & Co-Curricular (கலை மற்றும் இணைப்பாடவிதானம்)', value: 'Co-Curricular' },
        ]
      },
      initialValue: 'Academics'
    }),
    defineField({ name: 'year', title: 'Year (ஆண்டு)', type: 'number', initialValue: 2026, validation: r => r.required() }),
    defineField({ name: 'photo', title: 'Student / Team Photo (படம்)', type: 'image', options: { hotspot: true } }),
  ],
})
~~~

### 6.4 `siteSettings.ts` (General School Info & Stats)
~~~typescript
import { defineField, defineType } from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'School Settings & Stats (பாடசாலை விபரங்கள்)',
  type: 'document',
  fields: [
    defineField({ name: 'schoolName_ta', title: 'School Name (Tamil)', type: 'string' }),
    defineField({ name: 'schoolName_en', title: 'School Name (English)', type: 'string' }),
    defineField({ name: 'motto_ta', title: 'School Motto (Tamil)', type: 'string' }),
    defineField({ name: 'motto_en', title: 'School Motto (English)', type: 'string' }),
    defineField({ name: 'principalName_ta', title: 'Principal Name (Tamil)', type: 'string' }),
    defineField({ name: 'principalName_en', title: 'Principal Name (English)', type: 'string' }),
    defineField({ name: 'principalPhoto', title: 'Principal Photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'principalMessage_ta', title: 'Principal Message (Tamil)', type: 'text', rows: 5 }),
    defineField({ name: 'principalMessage_en', title: 'Principal Message (English)', type: 'text', rows: 5 }),
    defineField({ name: 'totalStudents', title: 'Total Students Count', type: 'number' }),
    defineField({ name: 'totalTeachers', title: 'Total Teachers Count', type: 'number' }),
    defineField({ name: 'foundedYear', title: 'Founded Year', type: 'number' }),
    defineField({ name: 'awardsCount', title: 'Total Awards / National Ranks', type: 'number' }),
  ],
})
~~~

## 7. Pre-Populated Dummy Data Requirements (`src/data/mockData.ts`)
Populate realistic bilingual (Tamil + English) placeholder data so the site is 100% functional out-of-the-box:
- **School Name Placeholder:** "அறிவொளி மகா வித்தியாலயம் | Arivoli Maha Vidyalayam"
- **Motto Placeholder:** "கற்றலின் மேன்மை ஒழுக்கம் | Excellence Through Learning and Discipline"
- **Stats Placeholder:** Founded: 1952 (74+ Years), Students: 1,850+, Teachers: 95+, National/Provincial Awards: 120+
- **4 Realistic Notices:**
  1. Third Term Examination Timetable 2026 (`Exam` badge, with dummy PDF link)
  2. Annual Inter-House Sports Meet Date Announcement (`Urgent` badge)
  3. Special Public Holiday & School Reopening Notice (`Holiday` badge)
  4. Grade 6 & A/L Admissions Application Circular (`General` badge)
- **4 Realistic Events with working Unsplash educational image URLs:**
  1. Annual Inter-House Sports Meet 2026 (ஆண்டு இல்ல விளையாட்டுப் போட்டி)
  2. Tamil Literature & Cultural Festival - Kalai Vizha (தமிழ் இலக்கிய மற்றும் கலை விழா)
  3. Annual Science, Robotics & ICT Exhibition (நவீன விஞ்ஞான மற்றும் தொழிநுட்பக் கண்காட்சி)
  4. Annual Prize Giving Ceremony (ஆண்டுப் பரிசளிப்பு விழா)
- **6 Realistic Achievements:**
  1. G.C.E. A/L Examination — District 1st Rank in Physical Science Stream (`Academics`)
  2. G.C.E. O/L Examination — 18 Students Achieved All 9 'A' Distinctions (`Academics`)
  3. Grade 5 Scholarship Examination — 42 Students Scored Above Cut-off Mark (`Academics`)
  4. Provincial Schools Under-19 Football Championship — Gold Medal Winners (`Sports`)
  5. All-Island Tamil Day Competition (தமிழ் தினப் போட்டி) — 1st Place in Classical Drama (`Co-Curricular`)
  6. National School ICT & Coding Challenge — Best Innovation Award (`Co-Curricular`)
- **School Houses (Illams):**
  - Valluvar House (வள்ளுவர் இல்லம் - Red)
  - Bharathi House (பாரதி இல்லம் - Blue)
  - Kamban House (கம்பன் இல்லம் - Gold/Yellow)
  - Ilango House (இளங்கோ இல்லம் - Green)