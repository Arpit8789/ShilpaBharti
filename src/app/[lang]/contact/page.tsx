import type { Metadata } from "next";
import { WaIcon } from "@/components/Bits";
import { JholaTrigger } from "@/components/Jhola";
import { site } from "@/config/site";
import { asLang, pageMeta, type LangParams } from "@/lib/i18n";
import { hello, waLink } from "@/lib/whatsapp";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMeta(asLang((await params).lang), "/contact", { en: "Contact Shilpa on WhatsApp", hi: "WhatsApp पर शिल्पा से बात करें" }, { en: `Message Shilpa on WhatsApp at ${site.whatsappPretty} about a blouse, suit, lehenga or your own idea.`, hi: `ब्लाउज़, सूट, लहंगे या अपने ख़याल के लिए शिल्पा को ${site.whatsappPretty} पर WhatsApp कीजिए।` });
}

const starts = [
  { c: "#ffb21f", l: { en: "I need a blouse for my saree", hi: "मेरी साड़ी के लिए ब्लाउज़ चाहिए" } },
  { c: "#f7a8bd", l: { en: "I have a picture of what I want", hi: "मेरे पास तस्वीर है, वैसा ही चाहिए" } },
  { c: "#17c3c6", l: { en: "I want a suit made from my fabric", hi: "अपने कपड़े से सूट सिलवाना है" } },
  { c: "#d5f03f", l: { en: "I need something for a wedding", hi: "शादी के लिए कुछ बनवाना है" } },
  { c: "#ff8a4f", l: { en: "I'd like to drop off my measurements", hi: "अपना नाप देना है" } },
];

export default async function Page({ params }: LangParams) {
  const lang = asLang((await params).lang);
  const hi = lang === "hi";
  return (
    <div className="bg-lilac pt-32 md:pt-40">
      <div className="gutter">
        <h1 className="max-w-[12ch] font-display text-[clamp(3.2rem,11vw,10rem)]">{hi ? "एक लाइन चुनिए" : "Pick your first line"}</h1>
        <p className="mb-12 mt-4 max-w-[46ch] text-xl">{hi ? "जो आपकी बात हो उस पर दबाइए। WhatsApp खुलेगा और संदेश लिखा हुआ मिलेगा।" : "Tap the one that sounds like you. WhatsApp opens with the message already written."}</p>
      </div>
      <ul>
        {starts.map((s) => (
          <li key={s.l.en} style={{ backgroundColor: s.c }}>
            <a href={waLink(`${hello(lang)}\n\n${s.l[lang]}${hi ? "।" : "."}`)} target="_blank" rel="noopener" className="group flex min-h-[110px] items-center justify-between gap-6 py-6 gutter">
              <span className="font-display text-[clamp(1.6rem,4vw,3.6rem)] leading-tight transition-transform duration-500 ease-silk group-hover:translate-x-5">{s.l[lang]}</span>
              <WaIcon className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-[-14deg] group-hover:scale-125 md:h-14 md:w-14" />
            </a>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 bg-mist py-16 text-xl gutter">
        <JholaTrigger>{hi ? "अपना संदेश ख़ुद बनाएँ" : "Build your own message"}</JholaTrigger>
        <a className="link py-2" href={`tel:+${site.whatsapp}`}>{site.whatsappPretty}</a>
        <a className="link py-2" href={site.instagram.url} target="_blank" rel="noopener">@{site.instagram.handle}</a>
        {site.email && <a className="link py-2" href={`mailto:${site.email}`}>{site.email}</a>}
      </div>
    </div>
  );
}
