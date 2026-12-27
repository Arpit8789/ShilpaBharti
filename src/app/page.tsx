import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Lookbook } from "@/components/Lookbook";
import { CollectionIndex } from "@/components/CollectionIndex";
import { ProcessTape } from "@/components/ProcessTape";
import { Testimonials } from "@/components/Testimonials";
import { Reveal, SplitWords } from "@/components/Reveal";
import { ScrollStitch } from "@/components/Stitch";
import { ChalkNote } from "@/components/ChalkNote";
import { WhatsAppButton } from "@/components/WhatsApp";
import { designBySlug } from "@/content/designs";
import { compose } from "@/lib/whatsapp";
import { site } from "@/config/site";

export default function Home() {
  const jharokha = designBySlug("jharokha")!;
  const arghya = designBySlug("arghya")!;
  const latkan = designBySlug("mor-mahal")!.shots[3];
  return (
    <>
      <Hero />

      <Marquee className="-rotate-1 border-y border-kohl bg-kohl text-3xl text-khadi md:text-5xl" items={["Banarasi brocade", "Aari & thread work", "Gota lace", "Hand-painted", "Pleated sleeves", "Latkans", "Piping", "Mirror borders"]} />

      <section className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="manifesto">
        <ScrollStitch className="pointer-events-none absolute inset-x-0 top-10 h-[80%] w-full" d="M-20 60 C 200 10, 400 160, 600 90 S 980 -10, 1220 120 M -10 300 C 300 380, 700 240, 1210 360" />
        <div className="relative mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6 text-sindoor">№ 01 — The atelier</p>
            <h2 id="manifesto" className="display-lg">
              <SplitWords text="Not a shop. A single pair of hands, and a lot of patience." />
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-kohl/80 lg:col-span-6 lg:col-start-7 lg:pt-24">
            <Reveal><p>Every piece at {site.name} begins as a conversation and ends at the same worktable. {site.designer} listens, sketches, chooses where a motif should sit, and only then picks up the scissors.</p></Reveal>
            <Reveal delay={0.1}><p>Nothing is handed to a karigar down the lane. The cutting, the stitching, the piping, the latkans tied at the back — all of it is hers.</p></Reveal>
            <Reveal delay={0.2}><p className="font-display text-2xl italic text-kohl">That is why there is never a second one exactly like yours.</p></Reveal>
          </div>
        </div>

        <div className="relative mx-auto mt-24 grid max-w-[1500px] items-end gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <figure className="relative">
              <video className="aspect-video w-full object-cover" src="/media/atelier-hands.mp4" poster="/media/atelier-hands.jpg" autoPlay muted loop playsInline preload="none" aria-label="Shilpa pleating and cutting orange fabric with a measuring tape on her worktable" />
              <figcaption className="mt-3 flex justify-between text-sm text-kohl/60"><span>From her table — pleats, tape and shears.</span><span className="font-hand">real footage</span></figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
            <figure className="relative rotate-2 border-[6px] border-paper bg-paper shadow-xl">
              <div className="relative aspect-square"><Image src={latkan.src} alt={latkan.alt} fill sizes="(min-width:768px) 30vw, 100vw" placeholder="blur" className="object-cover" /></div>
            </figure>
            <ChalkNote className="mt-4" arrow="none">every latkan, folded & sewn by hand</ChalkNote>
          </Reveal>
        </div>
      </section>

      <Lookbook />

      <section className="px-5 py-28 md:px-10 md:py-40" aria-labelledby="collections-title">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4 text-sindoor">№ 03 — Collections</p>
              <h2 id="collections-title" className="display-lg max-w-3xl">Nine ways in. <em className="text-mehendi">One maker.</em></h2>
            </div>
            <p className="max-w-sm text-kohl/65">Hover a line to peek at the work. Every category can also be made entirely to your design.</p>
          </div>
          <CollectionIndex />
        </div>
      </section>

      <section className="relative overflow-hidden bg-mehendi px-5 py-28 text-khadi md:px-10 md:py-36" aria-labelledby="feature-title">
        <div className="mx-auto grid max-w-[1500px] items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[16/9] overflow-hidden"><Image src={jharokha.shots[0].src} alt={jharokha.shots[0].alt} fill sizes="(min-width:1024px) 50vw, 100vw" placeholder="blur" className="object-cover" /></div>
              <div className="absolute -bottom-10 -right-4 w-[38%] rotate-3 border-[6px] border-paper shadow-2xl md:-right-10">
                <div className="relative aspect-[5/12]"><Image src={arghya.shots[0].src} alt={arghya.shots[0].alt} fill sizes="20vw" placeholder="blur" className="object-cover" /></div>
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow mb-5 text-haldi">№ 04 — Detail is the design</p>
            <h2 id="feature-title" className="display-lg">A back-neck shaped like a <em>temple window.</em> A saree that tells a <em>sunrise.</em></h2>
            <p className="mt-8 text-lg text-khadi/80">The pieces people remember are rarely loud. They are a lace frame placed exactly, a border reused as a cuff, a painted figure carrying fruit to the river.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={`/portfolio/${jharokha.slug}`} className="rounded-full bg-khadi px-6 py-3.5 text-sm font-semibold text-kohl transition hover:bg-haldi">See Jharokha</Link>
              <Link href={`/portfolio/${arghya.slug}`} className="rounded-full border border-khadi/50 px-6 py-3.5 text-sm font-semibold transition hover:bg-khadi hover:text-kohl">See Arghya</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pattern-paper px-5 py-28 md:px-10 md:py-40" aria-labelledby="process-title">
        <div className="mx-auto max-w-6xl">
          <div className="mb-20 text-center">
            <p className="eyebrow mb-4 text-sindoor">№ 05 — How it comes together</p>
            <h2 id="process-title" className="display-lg">From your screenshot<br /><em>to her shears.</em></h2>
          </div>
          <ProcessTape />
          <div className="mt-6 text-center"><Link href="/process" className="hover-underline font-semibold">Read the full process →</Link></div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-indigo-deep px-5 py-32 text-khadi md:px-10 md:py-44" aria-labelledby="custom-title">
        <span aria-hidden className="outline-text pointer-events-none absolute -right-10 top-0 select-none font-display text-[30vw] italic leading-none text-khadi/10">yours</span>
        <div className="relative mx-auto max-w-[1500px]">
          <p className="eyebrow mb-6 text-haldi">№ 06 — Custom Design Studio</p>
          <h2 id="custom-title" className="display-xl max-w-5xl"><SplitWords text="Bring the idea you couldn't find in any shop." /></h2>
          <div className="mt-12 flex flex-col gap-8 md:ml-[30%] md:flex-row md:items-center">
            <p className="max-w-md text-lg text-khadi/75">Share inspiration, choose fabric, send measurements — your whole brief arrives on her WhatsApp, ready to talk through.</p>
            <Link href="/custom" className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-sindoor px-8 py-5 font-semibold transition hover:bg-haldi hover:text-kohl">
              Open the studio <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-28 md:px-10 md:py-36" aria-labelledby="stories-title">
        <div className="mx-auto max-w-[1500px]">
          <p className="eyebrow mb-4 text-sindoor">№ 07 — Customer stories</p>
          <h2 id="stories-title" className="display-lg mb-14 max-w-3xl">Worn, and <em>remembered.</em></h2>
          <Testimonials />
        </div>
      </section>

      <section className="border-t border-dashed border-kohl/25 px-5 py-20 md:px-10">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <p className="font-display text-3xl md:text-5xl">Follow the table — <a className="italic text-sindoor hover-underline" href={site.instagram.url} target="_blank" rel="noopener">@{site.instagram.handle}</a></p>
          <WhatsAppButton message={compose("Hello", [`Namaste ${site.designer} ji, I'd love to get something made.`])} label="Say namaste" />
        </div>
      </section>
    </>
  );
}
