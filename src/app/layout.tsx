import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { plusJakartaSans, notoSansTamil, playfairDisplay, notoSerifTamil } from "./fonts";

export { plusJakartaSans, notoSansTamil, playfairDisplay, notoSerifTamil };

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.udapputmv.edu.lk").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "பு/உடப்பு தமிழ் மகா வித்தியாலயம் | P/Udappu Tamil Maha Vidyalayam",
  description:
    "Official Website of P/Udappu Tamil Maha Vidyalayam, Udappu. ஓது • உணர் • ஒழுகு | Learn • Realize • Practice. 123+ Years of Educational Legacy Since 1903. பு/உடப்பு தமிழ் மகா வித்தியாலயம் உத்தியோகபூர்வ இணையத்தளம்.",
  authors: [{ name: "N. Jarsikar", url: "https://www.linkedin.com/in/jarsikar-nallavairan-9448753a5" }],
  creator: "N. Jarsikar",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "P/Udappu Tamil Maha Vidyalayam",
    title: "பு/உடப்பு தமிழ் மகா வித்தியாலயம் | P/Udappu Tamil Maha Vidyalayam",
    description:
      "Official Website of P/Udappu Tamil Maha Vidyalayam, Udappu. ஓது • உணர் • ஒழுகு | Learn • Realize • Practice. 123+ Years of Educational Legacy Since 1903. பு/உடப்பு தமிழ் மகா வித்தியாலயம் உத்தியோகபூர்வ இணையத்தளம்.",
    images: [
      {
        url: "/hero-entrance.png",
        alt: "P/Udappu Tamil Maha Vidyalayam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "பு/உடப்பு தமிழ் மகா வித்தியாலயம் | P/Udappu Tamil Maha Vidyalayam",
    description:
      "Official Website of P/Udappu Tamil Maha Vidyalayam, Udappu. ஓது • உணர் • ஒழுகு | Learn • Realize • Practice. 123+ Years of Educational Legacy Since 1903.",
    images: ["/hero-entrance.png"],
  },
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
