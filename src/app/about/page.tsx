import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { ChalkNote } from "@/components/ChalkNote";
import { DrawStitch } from "@/components/Stitch";
import { designBySlug } from "@/content/designs";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMeta({
  title: "The Designer",
  description: `Meet ${site.designer}, the designer and maker behind Taanka — who personally imagines, cuts and hand-stitches every outfit.`,
  path: "/about",
});

const values = [
  ["She listens first.", "Before any sketch, she asks where you'll wear it, how you like to move, what you never want to feel in a blouse again."],
  ["She cuts it herself.", "Pattern placement decides everything — which paisley sits on the shoulder, where a border breaks. That's not delegated."],
  ["She finishes the inside.", "Seams, hooks and linings are done as neatly as the outside. You'll notice it the first time you put it on."],
  ["She reuses beautifully.", "A saree border becomes a cuff. Leftover brocade becomes a latkan. Little is wasted at her table."],
] as const;

export default function AboutPage() {
  const samandar = designBySlug("samandar")!;
  const dori = designBySlug("dori")!;
  return (
    <>
      <PageIntro no="05" eyebrow="The designer" hindi="शिल्प" title={`${site.designer}, and the table she works at.`} />
      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <video className="aspect-[4/5] w-full object-cover" src="/media/atelier-hands.mp4" poster="/media/atelier-hands.jpg" autoPlay muted loop playsInline preload="none" aria-label={`${site.designer}'s hands pleating fabric`} />
              <div className="absolute -bottom-8 -right-4 rotate-3 bg-haldi px-5 py-3 font-hand text-lg md:-right-8">her hands, her table</div>
            </div>
          </Reveal>
          <div className="space-y-7 text-lg leading-relaxed text-kohl/80 lg:col-span-6 lg:col-start-7">
            <Reveal><p className="font-display text-3xl leading-snug text-kohl md:text-4xl">Her name means <em className="text-sindoor">craft.</em> It turned out to be less a name than a job description.</p></Reveal>
            <Reveal delay={0.05}><p>{site.designer} designs and stitches women's clothing on her own — blouses with backs people turn around to look at, suits where the embroidery lines up at the collar, sarees painted figure by figure.</p></Reveal>
            <Reveal delay={0.1}><p>There's no workshop of tailors behind her. Each order is drafted, cut, stitched and finished by her, which is exactly why she takes a limited number at a time and why each piece carries something of her in it.</p></Reveal>
            <Reveal delay={0.15}><p>She loves the small decisions most: how deep a pleat should fold, which lace frames an opening, whether a latkan should be velvet or brocade. Those decisions are the difference between an outfit and <em>your</em> outfit.</p></Reveal>
            <DrawStitch className="h-16 w-72" d="M4 60 C 60 10, 120 100, 180 50 S 300 20, 396 50" viewBox="0 0 400 100" />
          </div>
        </div>
      </section>

      <section className="bg-kohl px-5 py-28 text-khadi md:px-10" aria-labelledby="how-she-works">
        <div className="mx-auto max-w-[1500px]">
          <h2 id="how-she-works" className="display-lg mb-16 max-w-3xl">How she works, <em className="text-haldi">in four habits.</em></h2>
          <div className="grid gap-px bg-khadi/15 md:grid-cols-2">
            {values.map(([t, b], i) => (
              <Reveal key={t} delay={i * 0.08} className="bg-kohl p-8 md:p-12">
                <span className="font-hand text-haldi">0{i + 1}</span>
                <h3 className="mt-3 font-display text-3xl">{t}</h3>
                <p className="mt-4 max-w-md text-khadi/70">{b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-28 md:px-10">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4"><div className="relative aspect-[4/5] -rotate-2 border-[6px] border-paper shadow-xl"><Image src={samandar.shots[2].src} alt={samandar.shots[2].alt} fill sizes="(min-width:768px) 33vw, 100vw" placeholder="blur" className="object-cover" /></div></Reveal>
          <Reveal delay={0.1} className="md:col-span-4"><div className="relative aspect-[4/5] rotate-2 border-[6px] border-paper shadow-xl md:mt-24"><Image src={dori.shots[1].src} alt={dori.shots[1].alt} fill sizes="(min-width:768px) 33vw, 100vw" placeholder="blur" className="object-cover" /></div></Reveal>
          <div className="md:col-span-4">
            <ChalkNote arrow="down-left">cut pieces → finished latkans</ChalkNote>
            <p className="mt-6 font-display text-3xl">Want to see what she&apos;s working on this week?</p>
            <a href={site.instagram.url} target="_blank" rel="noopener" className="mt-6 inline-flex rounded-full bg-sindoor px-6 py-3.5 text-sm font-semibold text-paper hover:bg-kohl">@{site.instagram.handle} ↗</a>
            <Link href="/portfolio" className="hover-underline ml-6 text-sm font-semibold">Portfolio →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
