import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Tamil, Playfair_Display, Noto_Serif_Tamil } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const notoSansTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display-en",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const notoSerifTamil = Noto_Serif_Tamil({
  variable: "--font-display-ta",
  subsets: ["tamil"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "பு/உடப்பு தமிழ் மகா வித்தியாலயம் | P/Udappu Tamil Maha Vidyalayam",
  description:
    "Official Website of P/Udappu Tamil Maha Vidyalayam, Udappu. ஓது • உணர் • ஒழுகு | Learn • Realize • Practice. 123+ Years of Educational Legacy Since 1903. பு/உடப்பு தமிழ் மகா வித்தியாலயம் உத்தியோகபூர்வ இணையத்தளம்.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  keywords: [
    "P/Udappu Tamil Maha Vidyalayam",
    "Udappu TMV",
    "School Udappu",
    "Tamil School",
    "Sri Lanka Schools",
    "Puttalam Schools",
    "School Website",
    "பு/உடப்பு தமிழ் மகா வித்தியாலயம்",
  ],
};

import { MainLayout } from "@/components/MainLayout";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ta"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${notoSansTamil.variable} ${playfairDisplay.variable} ${notoSerifTamil.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-800">
        <LanguageProvider>
          <MainLayout>{children}</MainLayout>
        </LanguageProvider>
      </body>
    </html>
  );
}
