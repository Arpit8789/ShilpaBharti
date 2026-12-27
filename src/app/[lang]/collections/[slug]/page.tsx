import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tile } from "@/components/Reveal";
import { collectionBySlug, collections } from "@/content/collections";
import { designsIn } from "@/content/designs";
import { asLang, href, langs, pageMeta } from "@/lib/i18n";

type P = { params: Promise<{ lang: string; slug: string }> };
export const generateStaticParams = () => langs.flatMap((lang) => collections.map((c) => ({ lang, slug: c.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const c = collectionBySlug(slug);
  return c ? pageMeta(asLang(lang), `/collections/${slug}`, c.title, c.body) : {};
}

export default async function Page({ params }: P) {
  const { lang: l, slug } = await params;
  const lang = asLang(l);
  const hi = lang === "hi";
  const c = collectionBySlug(slug);
  if (!c) notFound();
  const d = designsIn(c.slug);
  return (
    <>
      <header className={`pb-16 pt-32 gutter md:pt-40 ${c.ink === "light" ? "text-mist" : "text-jamun"}`} style={{ backgroundColor: c.world }}>
        <h1 className="max-w-[12ch] font-display text-[clamp(3rem,10vw,9rem)]">{c.title[lang]}</h1>
        <p className="mt-4 max-w-[44ch] text-xl">{c.body[lang]}</p>
        <Link href={href(lang, "/custom")} className="btn mt-8">{hi ? "अपना बनवाएँ" : "Have yours made"}</Link>
      </header>
      {d.length ? (
        <div className={`grid ${d.length > 1 ? "md:grid-cols-2" : ""}`}>{d.map((x, i) => <Tile key={x.slug} d={x} priority={i < 2} />)}</div>
      ) : (
        <p className="bg-mist py-24 text-2xl gutter">{hi ? "इसकी तस्वीरें अभी यहाँ नहीं हैं। शिल्पा से WhatsApp पर माँग लीजिए।" : "Photos of these aren't here yet. Ask Shilpa on WhatsApp and she can show you."}</p>
      )}
    </>
  );
}
