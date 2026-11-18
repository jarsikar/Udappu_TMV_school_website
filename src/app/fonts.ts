import { Plus_Jakarta_Sans, Noto_Sans_Tamil, Playfair_Display, Noto_Serif_Tamil } from 'next/font/google';

export const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  display: 'swap',
});

export const notoSansTamil = Noto_Sans_Tamil({
  variable: '--font-noto-tamil',
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const playfairDisplay = Playfair_Display({
  variable: '--font-display-en',
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
});

export const notoSerifTamil = Noto_Serif_Tamil({
  variable: '--font-display-ta',
  subsets: ['tamil'],
  weight: ['700', '800'],
  display: 'swap',
});
