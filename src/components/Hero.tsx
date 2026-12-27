"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { designBySlug } from "@/content/designs";
import { site } from "@/config/site";
import { ChalkNote } from "./ChalkNote";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const big = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const a = designBySlug("mor-mahal")!.shots[0];
  const b = designBySlug("chinar")!.shots[0];
  const c = designBySlug("samandar")!.shots[0];

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden px-5 pb-16 pt-32 md:px-10 md:pt-36">
      <motion.span style={{ y: big }} aria-hidden lang="hi" className="outline-text-sindoor pointer-events-none absolute -left-[4vw] top-[14vh] select-none font-hand text-[46vw] leading-none opacity-40 md:text-[30vw]">
        {site.devanagari}
      </motion.span>

      <div className="relative mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:pt-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="eyebrow mb-8 flex items-center gap-3">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-sindoor" /> Atelier of {site.designer} · Hand-stitched in {site.country}
          </motion.p>
          <h1 className="display-xxl">
            {["Every", "stitch", "has a"].map((w, i) => (
              <span key={w} className="block overflow-hidden">
                <motion.span className={`block ${i === 1 ? "pl-[12vw] italic text-sindoor lg:pl-[8vw]" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.35 + i * 0.12, ease }}>
                  {w}
                </motion.span>
              </span>
            ))}
            <span className="relative block overflow-hidden pb-[0.1em]">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.71, ease }}>
                signature<span className="text-sindoor">.</span>
              </motion.span>
            </span>
          </h1>
          <svg viewBox="0 0 900 60" className="-mt-2 h-8 w-[min(90%,640px)] md:h-12" fill="none" aria-hidden>
            <motion.path d="M5 40 C 120 5, 220 55, 340 30 S 560 10, 680 34 S 830 50, 895 18" stroke="var(--color-sindoor)" strokeWidth="2.4" strokeDasharray="12 9" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, delay: 1.2, ease: [0.65, 0, 0.35, 1] }} />
          </svg>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9, ease }} className="mt-10 grid max-w-2xl gap-8 md:ml-[12%] md:grid-cols-[1.2fr_1fr]">
            <p className="text-lg leading-relaxed text-kohl/80">
              {site.name} is not a tailoring counter. It is one woman's table — where every blouse, suit and lehenga is imagined, drafted, cut and hand-finished by {site.designer}, for one person at a time.
            </p>
            <div className="flex flex-col items-start gap-4">
              <Link href="/portfolio" className="group inline-flex items-center gap-3 rounded-full bg-kohl px-7 py-4 text-sm font-semibold text-khadi transition hover:bg-sindoor">
                Explore the work <span className="transition group-hover:translate-x-1">→</span>
              </Link>
              <Link href="/custom" className="hover-underline text-sm font-semibold">Design something with her</Link>
            </div>
          </motion.div>
        </div>

        <div className="relative h-[520px] sm:h-[620px] lg:col-span-5 lg:h-[760px]">
          <motion.div style={{ y: y1 }} initial={{ opacity: 0, rotate: -12, scale: 0.9 }} animate={{ opacity: 1, rotate: -5, scale: 1 }} transition={{ duration: 1.4, delay: 0.5, ease }} className="absolute left-0 top-6 w-[58%] border-[7px] border-paper bg-paper shadow-[0_30px_60px_-25px_rgb(23_21_28/.55)]">
            <div className="relative aspect-[3/4]"><Image src={b.src} alt={b.alt} fill priority placeholder="blur" sizes="(min-width:1024px) 22vw, 58vw" className="object-cover" /></div>
            <p className="px-1 pt-2 font-hand text-sm">Chinar — kashmiri vines</p>
          </motion.div>
          <motion.div style={{ y: y2 }} initial={{ opacity: 0, rotate: 14, scale: 0.9 }} animate={{ opacity: 1, rotate: 4, scale: 1 }} transition={{ duration: 1.4, delay: 0.7, ease }} className="absolute right-0 top-[30%] w-[62%] border-[7px] border-paper bg-paper shadow-[0_30px_60px_-25px_rgb(23_21_28/.55)]">
            <div className="relative aspect-[16/10]"><Image src={a.src} alt={a.alt} fill priority placeholder="blur" sizes="(min-width:1024px) 24vw, 62vw" className="object-cover" /></div>
            <p className="px-1 pt-2 font-hand text-sm">Mor Mahal — peacocks at the palace</p>
          </motion.div>
          <motion.div style={{ y: y3 }} initial={{ opacity: 0, rotate: -6, scale: 0.9 }} animate={{ opacity: 1, rotate: -2, scale: 1 }} transition={{ duration: 1.4, delay: 0.9, ease }} className="absolute bottom-0 left-[14%] w-[48%] border-[7px] border-paper bg-paper shadow-[0_30px_60px_-25px_rgb(23_21_28/.55)]">
            <div className="relative aspect-[4/3]"><Image src={c.src} alt={c.alt} fill placeholder="blur" sizes="(min-width:1024px) 18vw, 48vw" className="object-cover" /></div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="absolute -top-2 right-2 hidden md:block">
            <ChalkNote arrow="down-left">pleats folded by hand</ChalkNote>
          </motion.div>
          <motion.div initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 1.8, type: "spring", stiffness: 120 }} className="absolute bottom-[18%] right-[4%] flex h-28 w-28 items-center justify-center rounded-full bg-haldi text-center md:h-32 md:w-32">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden>
              <defs><path id="circ" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
              <text className="fill-kohl text-[9.5px] font-bold uppercase tracking-[0.22em]"><textPath href="#circ">made by one pair of hands · made by one pair of hands ·</textPath></text>
            </svg>
            <span className="font-display text-3xl italic">1:1</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
