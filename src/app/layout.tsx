import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Kalam } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TapeProgress } from "@/components/TapeProgress";
import { WhatsAppFloat } from "@/components/WhatsApp";
import { Providers } from "@/components/Providers";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["SOFT", "WONK", "opsz"], style: ["normal", "italic"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const kalam = Kalam({ subsets: ["latin", "devanagari"], weight: ["400", "700"], variable: "--font-kalam", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  keywords: ["designer blouse", "custom blouse stitching", "handmade Indian wear", "designer suits", "salwar suit stitching", "lehenga stitching", "hand-painted saree", "latkan", "boutique", "custom outfits India", site.instagram.handle],
  authors: [{ name: site.designer }],
  creator: site.designer,
  openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: site.url, title: `${site.name} — ${site.tagline}`, description: site.description },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
  category: "fashion",
};

export const viewport: Viewport = { themeColor: "#ece4d3", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.name,
  alternateName: site.devanagari,
  description: site.description,
  url: site.url,
  founder: { "@type": "Person", name: site.designer, jobTitle: "Fashion designer & maker" },
  sameAs: [site.instagram.url],
  ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
  ...(site.email ? { email: site.email } : {}),
  address: { "@type": "PostalAddress", addressCountry: "IN", ...(site.city ? { addressLocality: site.city } : {}) },
  makesOffer: ["Designer blouses", "Designer suits", "Salwar suits", "Kurtis", "Lehengas", "Festive & wedding wear", "Custom-designed outfits"].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable} ${kalam.variable}`}>
      <body className="grain weave">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-kohl focus:px-4 focus:py-2 focus:text-khadi">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <TapeProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
      </body>
    </html>
  );
}
