import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { ProcessTape } from "@/components/ProcessTape";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How It Works",
  description: "From inspiration and fabric selection to measurements, design, stitching, finishing and delivery — how a Taanka outfit is made, step by step.",
  path: "/process",
});

const faqs = [
  ["How long does it take?", "Most blouses and kurtis take one to two weeks; embroidered or lehenga work takes longer. Share your date early and she'll tell you honestly what's possible."],
  ["Can I bring my own fabric?", "Yes — and old sarees are welcome. Borders, pallus and leftover pieces often become cuffs, latkans and trims."],
  ["I'm not in the same city.", "Measurements can be guided over a video call or taken from a garment that fits you well. Finished pieces can be packed and sent."],
  ["Do you copy designer looks?", "She'll happily take inspiration from anything you love — then make it work for your body, your fabric and your budget."],
] as const;

export default function ProcessPage() {
  return (
    <>
      <PageIntro no="04" eyebrow="How it works" hindi="तरीका" title="Seven steps, one pair of hands." lede="No production line, no handovers. Here's what happens between your first message and the moment you put it on." />
      <section className="pattern-paper px-5 py-24 md:px-10">
        <div className="mx-auto max-w-6xl"><ProcessTape full /></div>
      </section>
      <section className="px-5 py-28 md:px-10" aria-labelledby="faq">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
          <h2 id="faq" className="display-lg lg:col-span-4">Things people <em>usually ask.</em></h2>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map(([q, a], i) => (
              <Reveal key={q} delay={i * 0.05}>
                <details className="group border-b border-dashed border-kohl/30 py-6" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl md:text-3xl">
                    {q}
                    <span className="text-sindoor transition-transform duration-500 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl text-kohl/75">{a}</p>
                </details>
              </Reveal>
            ))}
            <Link href="/custom" className="mt-12 inline-flex rounded-full bg-kohl px-7 py-4 text-sm font-semibold text-khadi transition hover:bg-sindoor">Start step one →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
