import { defineConfig, type LayoutProps } from 'sanity';
import { structureTool, type StructureResolver } from 'sanity/structure';
import { schema } from './src/sanity/schemaTypes';
import { AutoTranslateAction } from './src/sanity/actions/autoTranslateAction';
import { TeacherActionBar } from './src/sanity/components/TeacherActionBar';
import { SchoolStudioNavbar } from './src/sanity/components/SchoolStudioNavbar';
import React, { useEffect, createElement, Fragment } from 'react';
import { Bell, Calendar, Trophy, School, GraduationCap, BookOpen, Building2, Users, Dumbbell, Home, Landmark, Sparkles, Phone, Award, Mail, Inbox } from 'lucide-react';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '2x82k58u';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

/**
 * 1. School Logo Icon (small square used in browser tab / Studio header)
 *    — displays real logo image with maroon/gold fallback text
 */
const SchoolStudioLogo = () =>
  createElement(
    'div',
    {
      style: {
        width: '28px',
        height: '28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '5px',
        overflow: 'hidden',
        border: '1.5px solid #D4AF37',
        background: '#fff',
      },
    },
    createElement('img', {
      src: '/logo.png',
      alt: 'P/Udappu TMV',
      style: { width: '100%', height: '100%', objectFit: 'contain' },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (e: any) => {
        const img = e.currentTarget as HTMLImageElement;
        const parent = img.parentElement as HTMLElement | null;
        if (parent) {
          parent.style.background = '#800020';
          parent.style.color = '#D4AF37';
          parent.style.fontWeight = '800';
          parent.style.fontSize = '10px';
          parent.style.letterSpacing = '0.5px';
          img.style.display = 'none';
          parent.textContent = 'TMV';
        }
      },
    })
  );

/**
 * 2. Custom Studio Layout Wrapper:
 *    - Removes ?perspective=published so forms never lock into read-only
 *    - Injects CSS to hide confusing Published/Draft toggles
 *    - Hides developer-only "Scheduled Drafts" / Vision tabs
 */
function CustomStudioLayout(props: LayoutProps) {
  useEffect(() => {
    const sanitizePerspective = () => {
      if (typeof window !== 'undefined' && window.location.href.includes('perspective=published')) {
        const url = new URL(window.location.href);
        if (url.searchParams.get('perspective') === 'published') {
          url.searchParams.delete('perspective');
          window.history.replaceState(null, '', url.pathname + (url.search ? url.search : '') + url.hash);
        }
      }
    };

    sanitizePerspective();
    window.addEventListener('popstate', sanitizePerspective);
    window.addEventListener('hashchange', sanitizePerspective);
    const interval = setInterval(sanitizePerspective, 800);

    return () => {
      window.removeEventListener('popstate', sanitizePerspective);
      window.removeEventListener('hashchange', sanitizePerspective);
      clearInterval(interval);
    };
  }, []);

  return createElement(
    Fragment,
    null,
    createElement(
      'style',
      null,
      `
      /* ─── Hide confusing perspective toggle ──────────────────────────── */
      [data-testid="perspective-select"],
      [data-testid="document-panel-perspective-toggle"],
      [data-testid="pane-header-perspective"],
      [aria-label*="perspective" i],
      [aria-label*="View published" i],
      button[data-testid*="perspective" i] {
        display: none !important;
      }

      /* ─── Hide developer-only Scheduled Drafts & Vision tools ─────────── */
      [data-testid="tool-link"][href*="scheduled-publishing"],
      [data-testid="tool-link"][href*="vision"],
      a[href*="/admin/scheduled-publishing"],
      a[href*="/admin/vision"] {
        display: none !important;
      }

      /* ─── Teacher Action Bar button hover effect ──────────────────────── */
      .tmv-action-btn:hover {
        opacity: 0.85 !important;
        transform: translateY(-1px) !important;
      }
      `
    ),
    props.renderDefault(props)
  );
}

/**
 * 3. Custom Sidebar Structure:
 *    - Notice Board, Events & News, Achievements
 *    - Direct Single-Click Singleton for School Settings & Stats
 */
const structure: StructureResolver = (S) =>
  S.list()
    .title('பாடசாலை நிர்வாகம் (School CMS)')
    .items([
      // 1. Notice Board
      S.listItem()
        .title('Notice Board • அறிவித்தல்கள்')
        .icon(() => createElement(Bell, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.documentTypeList('notice')
            .title('All Notices (அனைத்து அறிவித்தல்கள்)')
        ),

      // 2. Events & News
      S.listItem()
        .title('Events & News • நிகழ்வுகள்')
        .icon(() => createElement(Calendar, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.documentTypeList('event')
            .title('All Events (அனைத்து நிகழ்வுகள்)')
        ),

      // 3. Achievements
      S.listItem()
        .title('Achievements • சாதனைகள்')
        .icon(() => createElement(Trophy, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.documentTypeList('achievement')
            .title('All Achievements (சாதனைகள் பட்டியல்)')
        ),

      // 4. Contact Inquiries Inbox
      S.listItem()
        .title('Contact Messages • தொடர்புச் செய்திகள்')
        .id('contactMessages')
        .icon(() => createElement(Inbox, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.documentTypeList('contactMessage')
            .title('Contact Inquiries Inbox (பெறப்பட்ட செய்திகள்)')
            .defaultOrdering([{ field: 'submittedAt', direction: 'desc' }])
        ),

      S.divider(),

      // 4. Home Page — Expandable 4-Section Menu
      S.listItem()
        .title('Home Page • முகப்புப் பக்கம்')
        .id('homePage')
        .icon(() => createElement(Home, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.list()
            .title('Home Page Sections (முகப்புப் பக்கம்)')
            .items([
              S.listItem()
                .title('🌟 Hero & Admissions Banner (முகப்பு & சேர்க்கை)')
                .icon(() => createElement(Home, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.document()
                    .schemaType('heroSection')
                    .documentId('heroSection')
                    .title('Hero & Admissions (முகப்பு & சேர்க்கை)')
                ),
              S.listItem()
                .title('📊 Statistics & Highlights (முக்கிய விபரங்கள்)')
                .icon(() => createElement(Trophy, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.documentTypeList('statCard')
                    .title('Statistics & Highlight Cards (முக்கிய விபரங்கள்)')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }])
                ),
              S.listItem()
                .title('🎓 Principal Leadership Message (அதிபர் உரை)')
                .icon(() => createElement(GraduationCap, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.document()
                    .schemaType('principalSection')
                    .documentId('principalSection')
                    .title("Principal's Leadership Message (அதிபர் உரை)")
                ),
              S.listItem()
                .title('📞 Contact & Office Info (தொடர்பு & அலுவலகம்)')
                .icon(() => createElement(Phone, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.document()
                    .schemaType('contactInfo')
                    .documentId('contactInfo')
                    .title('Contact & Office Info (தொடர்பு & அலுவலகம்)')
                ),
            ])
        ),

      // 5. About Us Page — Expandable 5-Section Menu
      S.listItem()
        .title('About Us • எம்மைப் பற்றி')
        .id('aboutPage')
        .icon(() => createElement(Landmark, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.list()
            .title('About Us Sections (எம்மைப் பற்றி)')
            .items([
              S.listItem()
                .title('🎯 Header, Vision & Mission (தொலைநோக்கு & பணிக்கூற்று)')
                .icon(() => createElement(Landmark, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.document()
                    .schemaType('aboutHeaderVision')
                    .documentId('aboutHeaderVision')
                    .title('Header, Vision & Mission (தொலைநோக்கு & பணிக்கூற்று)')
                ),
              S.listItem()
                .title('🏛️ Guiding Pillars of Character (வழிகாட்டும் தூண்கள்)')
                .icon(() => createElement(BookOpen, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.documentTypeList('mottoPillar')
                    .title('Guiding Pillars of Character (வழிகாட்டும் தூண்கள்)')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }])
                ),
              S.listItem()
                .title('⏳ Historical Milestones (வரலாற்று மைல்கற்கள்)')
                .icon(() => createElement(Calendar, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.documentTypeList('historicalMilestone')
                    .title('Historical Milestones (வரலாற்று மைல்கற்கள்)')
                    .defaultOrdering([{ field: 'year', direction: 'asc' }])
                ),
              S.listItem()
                .title('📜 Official Registry Cards (பதிவு விபரங்கள்)')
                .icon(() => createElement(Building2, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.documentTypeList('registryCard')
                    .title('Official Registry Cards (பதிவு விபரங்கள்)')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }])
                ),
              S.listItem()
                .title('🎵 School Anthem (கல்லூரி கீதம்)')
                .icon(() => createElement(Sparkles, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.document()
                    .schemaType('schoolAnthem')
                    .documentId('schoolAnthem')
                    .title('School Anthem (கல்லூரி கீதம்)')
                ),
            ])
        ),

      S.divider(),

      // 6. Academics & Campus Life — 5-item sub-menu
      S.listItem()
        .title('Academics • கல்விப்பிரிவு')
        .icon(() => createElement(GraduationCap, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.list()
            .title('Academics & Campus Life (கல்விப்பிரிவு)')
            .items([
              S.listItem()
                .title('🌟 Hero & Cover Photo (முகப்புப் படம்)')
                .icon(() => createElement(GraduationCap, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.document()
                    .schemaType('academicsPage')
                    .documentId('academicsPage')
                    .title('Hero & Cover Photo (முகப்புப் படம்)')
                ),
              S.listItem()
                .title('📚 Academic Divisions (கல்விப் பிரிவுகள்)')
                .icon(() => createElement(BookOpen, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.documentTypeList('academicDivision')
                    .title('Academic Divisions (கல்விப் பிரிவுகள்)')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }])
                ),
              S.listItem()
                .title('🏛️ Facilities & Labs (வளாக வசதிகள்)')
                .icon(() => createElement(Building2, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.documentTypeList('schoolFacility')
                    .title('Facilities & Labs (வளாக வசதிகள்)')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }])
                ),
              S.listItem()
                .title('👥 Clubs & Societies (மன்றங்கள்)')
                .icon(() => createElement(Users, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.documentTypeList('schoolClub')
                    .title('Clubs & Societies (மன்றங்கள்)')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }])
                ),
              S.listItem()
                .title('🏆 Sports & Athletics (விளையாட்டுக்கள்)')
                .icon(() => createElement(Dumbbell, { style: { width: '1.1em', height: '1.1em' } }))
                .child(
                  S.documentTypeList('schoolSport')
                    .title('Sports & Athletics (விளையாட்டுக்கள்)')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }])
                ),
            ])
        ),
    ]);

export default defineConfig({
  name: 'default',
  title: 'பு/உடப்பு தமிழ் மகா வித்தியாலயம் | நிர்வாக தளம் (CMS)',
  basePath: '/admin',
  projectId,
  dataset,
  icon: SchoolStudioLogo,
  releases: { enabled: false },
  tasks: { enabled: false },
  scheduledPublishing: { enabled: false },
  document: {
    comments: { enabled: false },

    // ── Document Actions: AutoTranslate visible next to Publish ────────────
    actions: (prev, context) => {
      if (['homePage', 'aboutPage', 'heroSection', 'statCard', 'principalSection', 'contactInfo', 'aboutHeaderVision', 'mottoPillar', 'historicalMilestone', 'registryCard', 'schoolAnthem', 'notice', 'event', 'achievement', 'siteSettings', 'academicsPage', 'academicDivision', 'schoolFacility', 'schoolClub', 'schoolSport'].includes(context.schemaType)) {
        const publishIndex = prev.findIndex(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (action: any) => action.action === 'publish' || action.name === 'PublishAction' || action === prev[0]
        );

        if (publishIndex !== -1) {
          const updated = [...prev];
          updated.splice(publishIndex + 1, 0, AutoTranslateAction);
          return updated;
        }

        return [AutoTranslateAction, ...prev];
      }
      return prev;
    },

    // ── Teacher Action Bar: injected at top of EVERY document form ──────────
    components: {
      unstable_layout: TeacherActionBar,
    },
  },
  studio: {
    components: {
      layout: CustomStudioLayout,
      navbar: SchoolStudioNavbar,
    },
  },
  plugins: [
    structureTool({
      structure,
    }),
  ],
  schema,
});
