import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import jharokha from "@/assets/cut/jharokha.webp";
import { Sewn } from "@/components/Bits";
import { Video } from "@/components/Reveal";
import { asLang, href, pageMeta, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMeta(asLang((await params).lang), "/about", { en: "Meet Shilpa", hi: "शिल्पा से मिलिए" }, { en: "Shilpa designs, cuts and stitches every Taanka piece herself.", hi: "टाँका का हर कपड़ा शिल्पा ख़ुद सोचती, काटती और सिलती हैं।" });
}

export default async function Page({ params }: LangParams) {
  const lang = asLang((await params).lang);
  const hi = lang === "hi";
  return (
    <>
      <section className="grid min-h-screen bg-genda md:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col justify-end pb-14 pt-32 gutter">
          <h1 className="font-display text-[clamp(3.4rem,10vw,9.5rem)]">{hi ? "ये हाथ शिल्पा के हैं" : "These are Shilpa's hands"}</h1>
          <p className="mt-6 max-w-[40ch] text-xl md:text-2xl">{hi ? "डिज़ाइन, कटाई और सिलाई, सब इन्हीं से होता है। बीच में कोई और नहीं।" : "They draw the design, cut the cloth and guide it under the needle. Nobody stands in between."}</p>
        </div>
        <Video name="atelier-hands" label={hi ? "नारंगी कपड़े पर काम करते हाथ" : "Hands working on orange fabric"} className="h-[80vh] md:h-auto" />
      </section>
      <section className="grid items-center gap-10 bg-neem py-24 text-mist gutter md:grid-cols-2">
        <Image src={jharokha} alt={hi ? "मेहराब वाली पीठ का गुलाबी ब्लाउज़" : "Pink blouse with an arched back"} sizes="(min-width:768px) 46vw, 92vw" className="w-full" />
        <div className="space-y-6 text-xl">
          <h2 className="h-big"><Sewn text={hi ? "वो पीठ से शुरू करती हैं" : "She starts from the back"} /></h2>
          <p>{hi ? "उनका काम देखिए तो एक बात बार बार दिखती है। पीठ पर महल की खिड़की, बूँद जैसा कीहोल, काटती हुई डोरियाँ। जहाँ आपकी अपनी नज़र नहीं जाती, वहीं सबसे ज़्यादा ध्यान दिया गया है।" : "Look through her work and one habit keeps showing up. A palace window, a keyhole, cords that cross. The side you never see on yourself is the side she fusses over most."}</p>
          <p>{hi ? "साड़ी का बॉर्डर कफ़ बन जाता है। बचा हुआ कपड़ा लटकन बन जाता है।" : "A saree's border turns into cuffs. Matching cloth turns into latkans."}</p>
          <Link href={href(lang, "/portfolio")} className="btn btn-thread">{hi ? "उनका काम देखें" : "See her work"}</Link>
        </div>
      </section>
      <section className="grid bg-mist md:grid-cols-2">
        <Video name="lotus" label={hi ? "कपड़े पर कमल रंगते हुए" : "Painting lotuses on cloth"} className="h-[75vh] md:h-[90vh]" />
        <div className="flex flex-col justify-center gap-6 py-20 text-xl gutter">
          <h2 className="h-big"><Sewn text={hi ? "टाँका क्यों?" : "Why Taanka?"} /></h2>
          <p>{hi ? "टाँका यानी एक सिलाई। सबसे छोटी चीज़, जिस पर पूरा कपड़ा टिका होता है।" : "Taanka is the Hindi word for a single stitch. It is the smallest thing in a garment, and everything else hangs on it."}</p>
          <Link href={href(lang, "/custom")} className="btn self-start">{hi ? "अपना डिज़ाइन शुरू करें" : "Start your design"}</Link>
        </div>
      </section>
    </>
  );
}
