'use client';

/**
 * SchoolStudioNavbar — wraps the default Sanity Studio navbar with a clean
 * Maroon & Gold welcome banner at the top of /admin featuring:
 *   - Real school crest (/logo.png) and bilingual admin title
 *   - Quick-Add shortcut buttons (New Notice, New Event, New Achievement) via Sanity router
 *   - View Live Website link
 */

import React from 'react';
import { type NavbarProps } from 'sanity';
import { useRouter } from 'sanity/router';

const navbarWrap: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const topBar: React.CSSProperties = {
  background: 'linear-gradient(90deg, #3B000E 0%, #800020 55%, #5A0016 100%)',
  borderBottom: '2.5px solid #D4AF37',
  padding: '10px 20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: '12px',
  minHeight: '56px',
};

const logoArea: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
};

const logoImg: React.CSSProperties = {
  width: '40px',
  height: '40px',
  objectFit: 'contain',
  borderRadius: '8px',
  border: '1.5px solid #D4AF37',
  background: '#fff',
  padding: '2px',
  flexShrink: 0,
};

const titleStyle: React.CSSProperties = {
  color: '#FDE68A',
  fontWeight: 800,
  fontSize: '13.5px',
  lineHeight: 1.3,
  letterSpacing: '0.2px',
};

const quickBtnsArea: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexWrap: 'wrap',
};

const qBtn: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '5px',
  padding: '7px 13px',
  borderRadius: '8px',
  border: '1.5px solid rgba(253, 230, 138, 0.5)',
  background: 'rgba(212, 175, 55, 0.14)',
  color: '#FEF3C7',
  fontWeight: 700,
  fontSize: '11.5px',
  cursor: 'pointer',
  fontFamily: 'inherit',
  transition: 'background 0.15s, transform 0.1s',
  whiteSpace: 'nowrap',
  textDecoration: 'none',
};

const liveBtn: React.CSSProperties = {
  ...qBtn,
  borderColor: 'rgba(255,255,255,0.4)',
  color: '#FFFFFF',
  background: 'rgba(255,255,255,0.1)',
};

export function SchoolStudioNavbar(props: NavbarProps) {
  const router = useRouter();

  return React.createElement(
    'div',
    { style: navbarWrap },

    // Maroon & Gold Welcome Banner
    React.createElement(
      'div',
      { style: topBar },

      // Left: Real School Logo & Title
      React.createElement(
        'div',
        { style: logoArea },
        React.createElement('img', {
          src: '/logo.png',
          alt: 'P/Udappu TMV',
          style: logoImg,
          onError: (e: React.SyntheticEvent<HTMLImageElement>) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          },
        }),
        React.createElement(
          'div',
          { style: titleStyle },
          'பு/உடப்பு தமிழ் மகா வித்தியாலயம் — இணையத்தள நிர்வாக தளம் (School Website Admin)'
        )
      ),

      // Right: Quick-Add Shortcuts & Live Website Link
      React.createElement(
        'div',
        { style: quickBtnsArea },

        React.createElement(
          'button',
          {
            type: 'button',
            className: 'tmv-action-btn',
            style: qBtn,
            onClick: () => router.navigateIntent('create', { type: 'notice' }),
            title: 'Create a new Notice',
          },
          '➕ புதிய அறிவித்தல் (New Notice)'
        ),

        React.createElement(
          'button',
          {
            type: 'button',
            className: 'tmv-action-btn',
            style: qBtn,
            onClick: () => router.navigateIntent('create', { type: 'event' }),
            title: 'Create a new Event',
          },
          '➕ புதிய நிகழ்வு (New Event)'
        ),

        React.createElement(
          'button',
          {
            type: 'button',
            className: 'tmv-action-btn',
            style: qBtn,
            onClick: () => router.navigateIntent('create', { type: 'achievement' }),
            title: 'Create a new Achievement',
          },
          '➕ புதிய சாதனை (New Achievement)'
        ),

        React.createElement(
          'a',
          {
            href: '/',
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'tmv-action-btn',
            style: liveBtn,
            title: 'View the live school website',
          },
          '🏠 View Live Website'
        )
      )
    ),

    // Default Sanity Navbar below
    props.renderDefault(props)
  );
}
