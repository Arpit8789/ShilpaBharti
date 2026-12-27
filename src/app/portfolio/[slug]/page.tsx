import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { designs, designBySlug } from "@/content/designs";
import { collectionBySlug } from "@/content/collections";
import { Gallery } from "@/components/Gallery";
import { WhatsAppButton } from "@/components/WhatsApp";
import { DesignTile } from "@/components/DesignTile";
import { Reveal } from "@/components/Reveal";
import { ChalkNote } from "@/components/ChalkNote";
import { designEnquiry } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return designs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = designBySlug((await params).slug);
  if (!d) return {};
  return pageMeta({ title: `${d.name} — ${collectionBySlug(d.categories[0])?.title}`, description: d.summary, path: `/portfolio/${d.slug}`, image: d.shots[0].src.src });
}

export default async function DesignPage({ params }: P) {
  const d = designBySlug((await params).slug);
  if (!d) notFound();
  const idx = designs.indexOf(d);
  const next = designs[(idx + 1) % designs.length];
  const related = designs.filter((x) => x.slug !== d.slug && x.categories.some((c) => d.categories.includes(c))).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: d.name,
    description: d.summary,
    image: d.shots.map((s) => `${site.url}${s.src.src}`),
    creator: { "@type": "Person", name: site.designer },
    genre: d.categories.map((c) => collectionBySlug(c)?.title),
  };

  return (
    <article className="px-5 pb-24 pt-28 md:px-10 md:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-[1500px]">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-kohl/55">
          <Link href="/portfolio" className="hover-underline">Portfolio</Link> <span className="mx-2">/</span>
          <Link href={`/collections/${d.categories[0]}`} className="hover-underline">{collectionBySlug(d.categories[0])?.title}</Link> <span className="mx-2">/</span>
          <span className="text-kohl">{d.name}</span>
        </nav>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7"><Gallery shots={d.shots} name={d.name} /></div>
          <div className="lg:col-span-5 lg:pl-6">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-sindoor">№ {String(idx + 1).padStart(2, "0")} — {d.categories.map((c) => collectionBySlug(c)?.title).join(" · ")}</p>
              <h1 className="display-xl mt-4">{d.name}</h1>
              <p className="mt-2 font-hand text-xl text-thread">{d.meaning}</p>
              <p className="mt-8 text-xl leading-relaxed">{d.summary}</p>
              <p className="mt-5 leading-relaxed text-kohl/75">{d.story}</p>
              <div className="mt-8 flex gap-2" aria-label="Colour story">
                {d.palette.map((c) => <span key={c} className="h-10 flex-1 first:rounded-l-full last:rounded-r-full" style={{ background: c }} title={c} />)}
              </div>
              <dl className="mt-8 border-t border-dashed border-kohl/30">
                {d.details.map((x, i) => (
                  <div key={x} className="flex gap-4 border-b border-dashed border-kohl/30 py-3 text-sm">
                    <dt className="w-8 font-hand text-thread">{String(i + 1).padStart(2, "0")}</dt>
                    <dd>{x}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-col items-start gap-4">
                <WhatsAppButton message={designEnquiry(d)} label="Ask for something like this" variant="sindoor" />
                <Link href="/custom" className="hover-underline text-sm font-semibold">Or design your own version →</Link>
              </div>
              <ChalkNote className="mt-8" arrow="none">each piece is made to your measurements — no two are the same</ChalkNote>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-32" aria-labelledby="rel">
            <h2 id="rel" className="display-lg mb-12">From the same <em>drawer</em></h2>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => <DesignTile key={r.slug} d={r} index={i} />)}
            </div>
          </section>
        )}

        <Reveal>
          <Link href={`/portfolio/${next.slug}`} className="group mt-32 flex items-end justify-between border-t border-dashed border-kohl/30 pt-8">
            <span className="eyebrow text-kohl/50">Next piece</span>
            <span className="font-display text-5xl transition group-hover:italic group-hover:text-sindoor md:text-8xl">{next.name} →</span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
