import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { collections, collectionBySlug } from "@/content/collections";
import { designsIn } from "@/content/designs";
import { DesignTile } from "@/components/DesignTile";
import { PageIntro } from "@/components/PageIntro";
import { WhatsAppButton } from "@/components/WhatsApp";
import { collectionEnquiry } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = collectionBySlug((await params).slug);
  if (!c) return {};
  return pageMeta({ title: `${c.title} — hand-stitched to order`, description: `${c.line} ${c.body}`, path: `/collections/${c.slug}` });
}

const toneBg = { sindoor: "bg-sindoor", indigo: "bg-indigo", mehendi: "bg-mehendi", kohl: "bg-kohl", haldi: "bg-haldi" } as const;

export default async function CollectionPage({ params }: P) {
  const c = collectionBySlug((await params).slug);
  if (!c) notFound();
  const list = designsIn(c.slug);
  const i = collections.indexOf(c);
  const next = collections[(i + 1) % collections.length];

  return (
    <>
      <PageIntro no={String(i + 1).padStart(2, "0")} eyebrow="Collection" hindi={c.hindi} title={c.title} lede={c.body}>
        <div className="mt-10 flex flex-wrap items-center gap-6 md:ml-[18%]">
          <span className={`h-3 w-24 ${toneBg[c.tone]}`} aria-hidden />
          <p className="font-display text-2xl italic">{c.line}</p>
        </div>
      </PageIntro>
      <section className="px-5 pb-28 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          {list.length ? (
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((d, k) => <div key={d.slug} className={k % 3 === 1 ? "lg:translate-y-16" : ""}><DesignTile d={d} index={k} /></div>)}
            </div>
          ) : (
            <div className="pattern-paper border border-dashed border-indigo/30 px-6 py-20 text-center md:px-20">
              <p className="font-hand text-xl text-sindoor">the photographs for this drawer are still being taken</p>
              <p className="mx-auto mt-4 max-w-2xl font-display text-3xl md:text-4xl">{c.title} are made entirely to order — designed with you, around your fabric and your occasion.</p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <WhatsAppButton message={collectionEnquiry(c.title)} label={`Ask about ${c.title.toLowerCase()}`} />
                <Link href="/custom" className="rounded-full border border-dashed border-kohl/50 px-6 py-3.5 text-sm font-semibold hover:bg-kohl hover:text-khadi">Open the custom studio</Link>
              </div>
            </div>
          )}
          {list.length > 0 && (
            <div className="mt-28 flex flex-col items-start justify-between gap-6 border-t border-dashed border-kohl/30 pt-10 md:flex-row md:items-center">
              <p className="max-w-xl font-display text-3xl">Want one of these in your colours, your fabric, your fit?</p>
              <WhatsAppButton message={collectionEnquiry(c.title)} />
            </div>
          )}
          <Link href={`/collections/${next.slug}`} className="group mt-24 flex items-end justify-between border-t border-dashed border-kohl/30 pt-8">
            <span className="eyebrow text-kohl/50">Next drawer</span>
            <span className="font-display text-4xl transition group-hover:italic group-hover:text-sindoor md:text-7xl">{next.title} →</span>
          </Link>
        </div>
      </section>
    </>
  );
}
