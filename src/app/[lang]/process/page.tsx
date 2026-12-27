import type { Metadata } from "next";
import { ProcessCloth } from "@/components/ProcessCloth";
import { asLang, pageMeta, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMeta(asLang((await params).lang), "/process", { en: "How your outfit is made", hi: "आपका कपड़ा कैसे बनता है" }, { en: "From your idea to a finished garment: fabric, measurements, design, stitching, hand finishing and handover.", hi: "ख़याल से तैयार कपड़े तक: कपड़ा, नाप, डिज़ाइन, सिलाई, हाथ की सजावट और डिलीवरी।" });
}

export default async function Page({ params }: LangParams) {
  const hi = asLang((await params).lang) === "hi";
  return (
    <div className="bg-lilac pt-28 md:pt-32">
      <h1 className="mb-14 max-w-[12ch] font-display text-[clamp(3.2rem,11vw,10rem)] gutter">{hi ? "ख़याल से अलमारी तक" : "From a thought to your wardrobe"}</h1>
      <ProcessCloth />
    </div>
  );
}
