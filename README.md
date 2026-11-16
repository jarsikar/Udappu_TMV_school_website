# பு/உடப்பு தமிழ் மகா வித்தியாலயம்
## P/Udappu Tamil Maha Vidyalayam — Official School Platform & Bilingual CMS

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Sanity Studio](https://img.shields.io/badge/Sanity_Studio-v3-F03E2F?style=for-the-badge&logo=sanity)](https://www.sanity.io/)
[![Google Gemini AI](https://img.shields.io/badge/Gemini_AI-2.5_Flash-8E75C2?style=for-the-badge&logo=google)](https://aistudio.google.com/)

An official, modern, and high-performance digital school platform engineered for **P/Udappu Tamil Maha Vidyalayam (பு/உடப்பு தமிழ் மகா வித்தியாலயம்)**, Sri Lanka. Designed for students, teachers, parents, alumni, and global visitors, the application combines a fast public web portal with an intuitive, teacher-friendly headless CMS powered by AI auto-translation.

---

## 🌟 Key Features

### 1. 🌐 Seamless Bilingual Experience (தமிழ் & English)
- **Instant Language Toggle**: Real-time switching between Tamil and English with zero page reloads.
- **Deep Localization**: Comprehensive translations across school notices, circulars, event reports, achievement logs, and administrative settings.
- **Sri Lankan Educational Hierarchy**: Accurately respects Sri Lankan schooling terms (e.g., *Zonal/Provincial Competitions*, *All-Island Honors*, *Grade 5 Scholarship*, *G.C.E. O/L*, *G.C.E. A/L*).

### 2. 🤖 Gemini AI Context-Aware Auto-Translate
- **Contextual Reasoning**: Powered by Google Gemini 2.5 (`gemini-2.5-flash`) with calibrated reasoning (`thinkingBudget: 512`, `temperature: 0.3`).
- **Batch Processing**: Single-request batch translation translating titles, locations, and multi-paragraph article bodies in 1–2 seconds.
- **Bi-directional Support**: Translates smoothly from Tamil ➔ English or English ➔ Tamil with optional re-translation override.
- **Natural School Journalism**: Employs an educational journalism system prompt that preserves formal, inspiring tone rather than literal word-for-word substitutions.

### 3. 📝 Teacher-First Sanity Studio (`/admin`)
- **Embedded Studio v3**: Studio is mounted directly inside the Next.js App Router under `/admin`.
- **Top Action Bar (`TeacherActionBar`)**: Three prominent, bilingual buttons pinned at the top of every document form:
  1. `🌐 Auto-Translate (தானியங்கி மொழிபெயர்ப்பு)` with progress animation and status banners.
  2. `🗑️ Delete Post (பதிவை நீக்கு)` with confirmation safeguards.
  3. `➕ Add New Item (புதிய பதிவு சேர்க்க)` for quick publishing.
- **Zero Duplicate Entry**: Unified text fields (`article_ta` / `article_en`) eliminate the need for teachers to enter separate summary and article blocks.
- **Automated Legacy Migration**: Automatically merges and cleans up legacy fields behind the scenes without displaying schema warnings.

### 4. 📸 Custom Bulk Multi-Photo Uploader (`MultiPhotoUploadInput`)
- **Drag-and-Drop / Multi-Select**: Upload 5, 10, or 20+ high-resolution photos in a single gesture.
- **Parallel Upload Engine**: Built-in asset pipeline that streams files directly into Sanity with live percentage progress, bypassing item modal crash bugs.
- **Automatic Main Cover Selection**: The first uploaded photo automatically serves as the primary cover photo across card grids and hero banners.

### 5. 🎨 Smart Context-Aware Fallback Covers (`SmartCoverImage`)
- **Real Photos First**: Real teacher-uploaded photos are prioritized with Next.js image optimization.
- **Intelligent Fallback Architecture**: When no photo is provided, the platform dynamically generates a context-aware fallback cover reflecting the exact category:
  - 🏆 *Sports*: Athletics, football, cricket, volleyball, sports meet shields.
  - 🏅 *Cultural / Arts*: Traditional ceremonies, ponnadai, lighting of oil lamps, dance.
  - 🎓 *Academic*: Prize giving, G.C.E. examination results, scholarship toppers.
  - 🔬 *Science & Technology*: ICT lab sessions, science exhibitions.

### 6. 📱 Clean Copy-Pasted Text & Lightbox Gallery
- **Rich Text Formatter (`FormattedText`)**: Seamlessly renders WhatsApp or social-media copy-pasted text, preserving line breaks (`\n`, `\n\n`), `*bold*` highlights, and `#hashtags`.
- **Title Sanitizer (`cleanTitle`)**: Automatically cleans decorative asterisks from card titles and SEO tags.
- **Interactive Lightbox**: Fullscreen, swipeable photo gallery modal with thumbnail strip and external album links (`morePhotosUrl`).

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 15 (App Router)](https://nextjs.org/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (Strict Mode) |
| **Styling** | [Tailwind CSS 3.4](https://tailwindcss.com/) with Custom Maroon & Gold School Palette |
| **CMS** | [Sanity Studio v3](https://www.sanity.io/) (`next-sanity`) |
| **AI Translation** | [Google Gemini 2.5 Flash](https://aistudio.google.com/) via Official REST API |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Asset Optimization** | Next.js Image Optimization with remote CDN patterns |

---

## 📁 Project Structure

```text
├── public/                       # Static assets (school logo, hero banners, circular PDFs)
├── sanity.config.ts              # Sanity Studio root configuration & custom plugins
├── src/
│   ├── app/
│   │   ├── about/                # School history, vision, mission, and school anthem (பள்ளிப் பண்)
│   │   ├── academics/            # Academic sections (Primary, Secondary, A/L Streams)
│   │   ├── achievements/         # Achievements hall of fame & detail routes ([slug])
│   │   ├── admin/                # Embedded Sanity Studio route
│   │   ├── api/
│   │   │   └── translate/        # Gemini 2.5 Flash bilingual translation API route
│   │   ├── contact/              # Contact info, map, and visitor feedback form
│   │   ├── events/               # School events & news gallery routes ([slug])
│   │   ├── notices/              # Circulars, exam timetables, and PDF downloads
│   │   ├── layout.tsx            # Root layout with bilingual LanguageProvider & Navbar
│   │   └── page.tsx              # Homepage (Hero, Urgent Ticker, Stats, Principal Message)
│   ├── components/
│   │   ├── FormattedText.tsx     # Preserves line breaks, *bold*, and styled hashtags
│   │   ├── LightboxModal.tsx     # Fullscreen photo gallery viewer
│   │   ├── MultiPhotoUploadInput.tsx # Bulk drag-and-drop image uploader for Sanity
│   │   ├── Navbar.tsx            # Responsive navigation with language toggle
│   │   ├── NoticeAndEventsFeed.tsx # Real-time school news feed
│   │   ├── SmartCoverImage.tsx   # Context-aware fallback covers
│   │   └── ViewMorePhotosButton.tsx # External photo album link component
│   ├── context/
│   │   └── LanguageContext.tsx   # Client-side bilingual state management (ta / en)
│   ├── data/
│   │   └── mockData.ts           # Resilient fallback mock data for offline/build environments
│   └── sanity/
│       ├── client.ts             # Live GROQ fetchers, reactive hooks, and fallback mappers
│       └── schemaTypes/          # Sanity document schemas (event, achievement, notice, siteSettings)
├── .env.example                  # Template of required environment variables
└── README.md                     # Project documentation
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18.17.0 or higher
- **npm** or **pnpm**
- A free **Google AI Studio** account for Gemini API access
- A free **Sanity.io** account for content management

### 2. Clone & Install
```bash
git clone https://github.com/<your-username>/udappu-mv-portal.git
cd udappu-mv-portal
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local` and add your project keys:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
GEMINI_API_KEY=your_gemini_api_key_here
```

> **Note**: `.env.local` is listed in `.gitignore` and will never be committed to version control.

### 4. Run Development Server
```bash
npm run dev
```
- Open [http://localhost:3000](http://localhost:3000) to view the school website.
- Open [http://localhost:3000/admin](http://localhost:3000/admin) to access Sanity Studio.

### 5. Type Checking & Quality Verification
```bash
# Verify TypeScript strict typing
npx tsc --noEmit

# Run ESLint rules
npx eslint .
```

### 6. Build for Production
```bash
npm run build
npm run start
```

---

## 🔒 Security Best Practices
- **API Keys**: All server keys (`GEMINI_API_KEY`, `SANITY_API_TOKEN`) are strictly scoped to server-side API routes and are inaccessible to client browsers.
- **Git Protection**: `.gitignore` is configured to prevent committing `.env`, `.env.local`, `.next`, or build artifacts.

---

## 🏫 About P/Udappu Tamil Maha Vidyalayam
- **Location**: Udappu, Puttalam District, North Western Province, Sri Lanka.
- **Motto**: *"ஒழுக்கமும் அறிவும் எம் கண்"* (Discipline and Knowledge are our Eyes).
- **Streams**: Primary Education, Secondary Education, G.C.E. O/L, G.C.E. A/L (Science, Commerce, Arts, Technology).

---

## 📄 License
This project is developed for **P/Udappu Tamil Maha Vidyalayam** and is maintained for educational and school community use.
