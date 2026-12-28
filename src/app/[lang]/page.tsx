import type { Metadata } from "next";
import Link from "next/link";
import { Anatomy } from "@/components/Anatomy";
import { SeamDraw, Sewn } from "@/components/Bits";
import { BlouseStudio } from "@/components/BlouseStudio";
import { ProcessCloth } from "@/components/ProcessCloth";
import { Rail } from "@/components/Rail";
import { Video } from "@/components/Reveal";
import { SewHero } from "@/components/SewHero";
import { asLang, href, pageMeta, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const m = pageMeta(asLang((await params).lang), "/", { en: "Taanka by Shilpa | Custom blouses, suits and lehengas", hi: "टाँका | शिल्पा के सिले ब्लाउज़, सूट और लहंगे" }, { en: "Designer blouses, suits, kurtis and lehengas designed, cut and stitched by one woman. Design your own blouse back and send it to her on WhatsApp.", hi: "डिज़ाइनर ब्लाउज़, सूट, कुर्ती और लहंगे, सब शिल्पा ख़ुद सोचती और सिलती हैं। अपना ब्लाउज़ डिज़ाइन कीजिए और WhatsApp पर भेजिए।" });
  return { ...m, title: { absolute: m.title as string } };
}

export default async function Home({ params }: LangParams) {
  const lang = asLang((await params).lang);
  const hi = lang === "hi";
  return (
    <>
      <SewHero />
      <Rail />
      <Anatomy />
      <section className="bg-[#f7a8bd] py-24 gutter lg:py-16"><BlouseStudio /></section>
      <section className="relative overflow-hidden bg-[#c8102e] text-white">
        <SeamDraw flip className="absolute inset-x-0 top-6 h-28 w-full" />
        <div className="grid md:grid-cols-[1.2fr_1fr]">
          <div className="relative flex flex-col justify-center gap-6 py-24 gutter">
            <h2 className="h-big"><Sewn text={hi ? "जो छपा नहीं, वो रंगा जाता है" : "If it isn't in the print, it gets painted"} /></h2>
            <p className="max-w-[42ch] text-xl">{hi ? "ये कमल कपड़े पर सीधे ब्रश से बन रहे हैं। पहले लाल, फिर हर पंखुड़ी पर सुनहरी लकीर।" : "These lotuses are going straight onto the cloth by brush. Red first, then a gold line around every petal."}</p>
            <div><Link href={href(lang, "/about")} className="btn btn-thread">{hi ? "शिल्पा से मिलिए" : "Meet Shilpa"}</Link></div>
          </div>
          <Video name="lotus" label={hi ? "कपड़े पर हाथ से कमल रंगते हुए" : "Lotus flowers being painted on fabric by hand"} className="h-[70vh] md:h-auto md:min-h-[88vh]" />
        </div>
      </section>
      <section className="bg-lilac pt-24">
        <h2 className="h-big mb-12 max-w-[22ch] gutter"><Sewn text={hi ? "ख़याल से अलमारी तक" : "From a thought to your wardrobe"} /></h2>
        <ProcessCloth short />
      </section>
    </>
  );
}
