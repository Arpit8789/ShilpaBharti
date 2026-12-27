import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BagButton } from "@/components/Bits";
import { JholaTrigger } from "@/components/Jhola";
import { AiTag, Loupe, Tile } from "@/components/Reveal";
import { site } from "@/config/site";
import { designBySlug, designs } from "@/content/designs";
import { asLang, href, langs, pageMeta } from "@/lib/i18n";

type P = { params: Promise<{ lang: string; slug: string }> };
export const generateStaticParams = () => langs.flatMap((lang) => designs.map((d) => ({ lang, slug: d.slug })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params;
  const d = designBySlug(slug);
  if (!d) return {};
  return pageMeta(asLang(lang), `/portfolio/${slug}`, { en: `${d.name.en}, ${d.meaning.en}`, hi: `${d.name.hi}, ${d.meaning.hi}` }, d.summary, `/og/${slug}.jpg`);
}

export default async function Page({ params }: P) {
  const { lang: l, slug } = await params;
  const lang = asLang(l);
  const hi = lang === "hi";
  const d = designBySlug(slug);
  if (!d) notFound();
  const i = designs.indexOf(d);
  const next = [1, 2].map((k) => designs[(i + k) % designs.length]);
  const ld = { "@context": "https://schema.org", "@type": "CreativeWork", name: d.name[lang], description: d.summary[lang], image: `${site.url}/og/${slug}.jpg`, creator: { "@type": "Person", name: site.designer } };
  return (
    <>
      <article className={`min-h-screen pb-20 pt-24 ${d.ink === "light" ? "text-mist" : "text-jamun"}`} style={{ backgroundColor: d.world }}>
        <div className="grid items-center gap-8 gutter lg:grid-cols-[1.7fr_1fr]">
          <Loupe d={d} />
          <div data-piece>
            <Link href={href(lang, "/portfolio")} className="link inline-block py-2">{hi ? "सारा काम देखें" : "All her work"}</Link>
            <h1 className="mt-2 text-[clamp(3.2rem,8vw,7rem)]">{d.name[lang]}</h1>
            <p className="text-xl">{d.meaning[lang]}</p>
            {d.aiStyled && <AiTag />}
            <p className="mt-6 text-xl">{d.summary[lang]}</p>
            <ul className="mt-6">{d.details.map((x) => <li key={x.en} className="border-t-2 border-dashed border-current/40 py-3 text-lg">{x[lang]}</li>)}</ul>
            <div className="mt-6 flex flex-wrap gap-3"><BagButton slug={d.slug} big /><JholaTrigger>{hi ? "इसके बारे में पूछें" : "Ask about it"}</JholaTrigger></div>
          </div>
        </div>
        {!d.aiStyled && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />}
      </article>
      <section aria-label={hi ? "और काम" : "More work"} className="grid md:grid-cols-2">{next.map((x) => <Tile key={x.slug} d={x} />)}</section>
    </>
  );
}
