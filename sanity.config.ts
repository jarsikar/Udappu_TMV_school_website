import { defineConfig, type LayoutProps } from 'sanity';
import { structureTool, type StructureResolver } from 'sanity/structure';
import { schema } from './src/sanity/schemaTypes';
import { AutoTranslateAction } from './src/sanity/actions/autoTranslateAction';
import { TeacherActionBar } from './src/sanity/components/TeacherActionBar';
import { SchoolStudioNavbar } from './src/sanity/components/SchoolStudioNavbar';
import React, { useEffect, createElement, Fragment } from 'react';
import { Bell, Calendar, Trophy, School, GraduationCap } from 'lucide-react';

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
        .title('Notice Board (அறிவித்தல்கள்)')
        .icon(() => createElement(Bell, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.documentTypeList('notice')
            .title('All Notices (அனைத்து அறிவித்தல்கள்)')
        ),

      // 2. Events & News
      S.listItem()
        .title('Events & News (நிகழ்வுகள் & செய்திகள்)')
        .icon(() => createElement(Calendar, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.documentTypeList('event')
            .title('All Events (அனைத்து நிகழ்வுகள்)')
        ),

      // 3. Achievements
      S.listItem()
        .title('Achievements (சாதனைகள்)')
        .icon(() => createElement(Trophy, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.documentTypeList('achievement')
            .title('All Achievements (சாதனைகள் பட்டியல்)')
        ),

      S.divider(),

      // 4. School Settings & Stats (Singleton)
      S.listItem()
        .title('School Settings & Stats (பாடசாலை விபரங்கள்)')
        .id('siteSettings')
        .icon(() => createElement(School, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('9c803275-8ed7-4491-a1e9-8784b65a6715')
            .title('School Settings & Stats (பாடசாலை விபரங்கள்)')
        ),

      // 5. Academics & Campus Life (Singleton)
      S.listItem()
        .title('Academics & Campus Life (கல்விப்பிரிவு)')
        .id('academicsPage')
        .icon(() => createElement(GraduationCap, { style: { width: '1.2em', height: '1.2em', strokeWidth: 2.2 } }))
        .child(
          S.document()
            .schemaType('academicsPage')
            .documentId('academicsPage')
            .title('Academics & Campus Life (கல்வி மற்றும் இணைப்பாடவிதானம்)')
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
      if (['notice', 'event', 'achievement', 'siteSettings', 'academicsPage'].includes(context.schemaType)) {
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
