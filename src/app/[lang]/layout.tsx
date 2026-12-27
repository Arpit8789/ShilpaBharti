import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Rozha_One } from "next/font/google";
import { AppProvider } from "@/components/App";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Jhola } from "@/components/Jhola";
import { ThreadCursor } from "@/components/ThreadCursor";
import { site } from "@/config/site";
import { asLang, langs, type LangParams } from "@/lib/i18n";
import "../globals.css";

const rozha = Rozha_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--font-rozha", display: "swap" });
const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], variable: "--font-anek", display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#24081f" };

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = asLang((await params).lang);
  return { metadataBase: new URL(site.url), title: { default: lang === "hi" ? "टाँका, शिल्पा के हाथों से" : "Taanka by Shilpa", template: lang === "hi" ? "%s | टाँका" : "%s | Taanka" }, manifest: "/manifest.webmanifest" };
}

export default async function Layout({ children, params }: LangParams & { children: React.ReactNode }) {
  const lang = asLang((await params).lang);
  const ld = { "@context": "https://schema.org", "@type": "ClothingStore", name: site.name, alternateName: site.nameHi, url: site.url, image: `${site.url}/og.jpg`, telephone: `+${site.whatsapp}`, founder: { "@type": "Person", name: site.designer }, sameAs: [site.instagram.url] };
  return (
    <html lang={lang === "hi" ? "hi-IN" : "en-IN"} className={`${rozha.variable} ${anek.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-jamun focus:p-4 focus:text-mist">{lang === "hi" ? "सीधे सामग्री पर जाएँ" : "Skip to content"}</a>
        <AppProvider lang={lang}>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Jhola />
          <ThreadCursor />
        </AppProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
