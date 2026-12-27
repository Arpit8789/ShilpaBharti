"use client";
import Link from "next/link";
import { site } from "@/config/site";
import { href } from "@/lib/i18n";
import { hello, waLink } from "@/lib/whatsapp";
import { useApp } from "./App";
import { Sewn, SeamDraw, WaIcon } from "./Bits";
import { nav } from "./Header";

export function Footer() {
  const { lang, t } = useApp();
  const hi = lang === "hi";
  const msg = `${hello(lang)}\n\n${hi ? "मैंने आपकी वेबसाइट देखी। मुझे कुछ सिलवाना है।" : "I saw your website. I'd like to get something stitched."}`;
  return (
    <footer className="relative overflow-hidden bg-jamun pb-28 pt-20 text-mist">
      <SeamDraw className="absolute inset-x-0 top-2 h-24 w-full" />
      <div className="relative gutter">
        <h2 className="font-display text-[clamp(3rem,12vw,11rem)]"><Sewn text={hi ? "बस नमस्ते लिखिए" : "Just say namaste"} /></h2>
        <a href={waLink(msg)} target="_blank" rel="noopener" className="btn btn-thread mt-8 text-xl"><WaIcon className="h-6 w-6" />{site.whatsappPretty}</a>
        <div className="mt-16 flex flex-wrap justify-between gap-8">
          <ul className="flex max-w-[640px] flex-wrap gap-x-7 gap-y-1">{nav.map((n) => <li key={n.path}><Link href={href(lang, n.path)} className="link inline-block py-2.5">{t(n.label)}</Link></li>)}</ul>
          <p><a className="link inline-block py-2.5" href={site.instagram.url} target="_blank" rel="noopener">Instagram @{site.instagram.handle}</a>{site.email && <><br /><a className="link" href={`mailto:${site.email}`}>{site.email}</a></>}{site.city && <><br />{site.city}</>}</p>
        </div>
      </div>
    </footer>
  );
}
