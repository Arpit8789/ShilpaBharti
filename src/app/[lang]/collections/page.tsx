import type { Metadata } from "next";
import { Bands } from "@/components/Bands";
import { asLang, pageMeta, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMeta(asLang((await params).lang), "/collections", { en: "Blouses, suits, kurtis and lehengas", hi: "ब्लाउज़, सूट, कुर्ती और लहंगे" }, { en: "Everything Shilpa designs and stitches: blouses, salwar suits, kurtis, lehengas, festive wear, custom pieces and latkans.", hi: "शिल्पा क्या क्या बनाती हैं: ब्लाउज़, सलवार सूट, कुर्ती, लहंगे, त्योहार के कपड़े, आपके डिज़ाइन और लटकन।" });
}

export default async function Page({ params }: LangParams) {
  const hi = asLang((await params).lang) === "hi";
  return (
    <div className="bg-lilac pt-28 md:pt-32">
      <h1 className="mb-10 max-w-[12ch] font-display text-[clamp(3.2rem,11vw,10rem)] gutter">{hi ? "क्या क्या बनता है" : "What she makes"}</h1>
      <Bands />
    </div>
  );
}
