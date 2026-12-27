import type { Metadata } from "next";
import { CustomStudio } from "@/components/CustomStudio";
import { asLang, pageMeta, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMeta(asLang((await params).lang), "/custom", { en: "Design your own blouse, suit or lehenga", hi: "अपना ब्लाउज़, सूट या लहंगा डिज़ाइन करें" }, { en: "Shape the neck, pick the fabric and lace, add measurements and photos, and send it all to Shilpa on WhatsApp.", hi: "गला बनाइए, कपड़ा और लेस चुनिए, नाप और फ़ोटो जोड़िए, और शिल्पा को WhatsApp पर भेज दीजिए।" });
}

export default function Page() {
  return <CustomStudio />;
}
