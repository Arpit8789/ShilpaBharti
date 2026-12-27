import Link from "next/link";
import { nav, site } from "@/config/site";
import { collections } from "@/content/collections";
import { Monogram } from "./Logo";
import { Marquee } from "./Marquee";
import { waLink, compose } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-kohl text-khadi">
      <Marquee className="border-y border-dashed border-khadi/15 text-3xl md:text-5xl" items={["Imagined by her", "Cut by her", "Stitched by her", "Finished by her", "Worn by you"]} />
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 py-16 md:grid-cols-12 md:px-10 md:py-24">
        <div className="md:col-span-5">
          <Monogram className="mb-6 h-16 w-16 text-khadi" />
          <p className="font-display text-3xl leading-tight md:text-4xl">
            Have an idea folded away somewhere? <em className="text-haldi">Unfold it here.</em>
          </p>
          <a href={waLink(compose("Hello", [`Namaste ${site.designer} ji, I have an idea for an outfit.`]))} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-3 rounded-full border border-khadi/40 px-6 py-3 text-sm font-semibold transition hover:border-haldi hover:bg-haldi hover:text-kohl">
            Start on WhatsApp <span aria-hidden>↗</span>
          </a>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm md:col-span-7 md:grid-cols-3">
          <div>
            <p className="eyebrow mb-4 text-khadi/50">Atelier</p>
            <ul className="space-y-2.5">{nav.map((n) => <li key={n.href}><Link className="hover-underline" href={n.href}>{n.label}</Link></li>)}</ul>
          </div>
          <div>
            <p className="eyebrow mb-4 text-khadi/50">Collections</p>
            <ul className="space-y-2.5">{collections.map((c) => <li key={c.slug}><Link className="hover-underline" href={`/collections/${c.slug}`}>{c.title}</Link></li>)}</ul>
          </div>
          <div>
            <p className="eyebrow mb-4 text-khadi/50">Find her</p>
            <ul className="space-y-2.5">
              <li><a className="hover-underline" href={site.instagram.url} target="_blank" rel="noopener">Instagram ↗</a></li>
              {site.email && <li><a className="hover-underline" href={`mailto:${site.email}`}>{site.email}</a></li>}
              <li>{site.city ? `${site.city}, ${site.country}` : `Ships across ${site.country}`}</li>
              <li className="text-khadi/60">{site.hours}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-3 border-t border-dashed border-khadi/15 px-5 py-6 text-xs text-khadi/50 md:flex-row md:px-10">
        <p>© {new Date().getFullYear()} {site.name} — atelier of {site.designer}. All photographs are of her own work.</p>
        <p className="font-hand text-sm">handmade, not mass-made</p>
      </div>
      <span aria-hidden className="outline-text pointer-events-none absolute -bottom-[0.22em] right-0 select-none font-display text-[26vw] leading-none text-khadi/10">{site.name}</span>
    </footer>
  );
}
