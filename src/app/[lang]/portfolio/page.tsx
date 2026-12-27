import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { asLang, pageMeta, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMeta(asLang((await params).lang), "/portfolio", { en: "Her work: blouses, suits and sarees", hi: "उनका काम: ब्लाउज़, सूट और साड़ी" }, { en: "Every piece Shilpa has made that you can see here, up close. Put the ones you like in your jhola and ask about them on WhatsApp.", hi: "शिल्पा का बनाया काम, पास से देखिए। जो पसंद आए उसे झोले में डालिए और WhatsApp पर पूछिए।" });
}

export default async function Page({ params }: LangParams) {
  const hi = asLang((await params).lang) === "hi";
  return (
    <div className="bg-mist pt-28 md:pt-32">
      <h1 className="font-display text-[clamp(3.2rem,12vw,11rem)] gutter">{hi ? "उनका काम" : "Her work"}</h1>
      <p className="mt-2 max-w-[52ch] text-xl gutter">{hi ? "असली कपड़ों की तस्वीरें, जिनका बैकग्राउंड हटाकर उन्हें सँवारा गया है। जो तस्वीर AI से बनी है, उस पर साफ़ लिखा है।" : "Photos of real garments, cut out of their backgrounds and retouched. Anything made with AI says so."}</p>
      <div className="mt-6"><Gallery /></div>
    </div>
  );
}
