"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { featured } from "@/content/designs";

export function Lookbook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const track = useRef<HTMLUListElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const measure = () => setDist(mq.matches && track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); mq.removeEventListener("change", measure); window.removeEventListener("resize", measure); };
  }, []);
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);

  return (
    <section ref={ref} className="relative bg-indigo text-khadi md:h-[300vh]" aria-labelledby="lookbook-title">
      <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden">
        <div className="flex items-end justify-between px-5 pb-8 pt-20 md:px-10 md:pt-0">
          <div>
            <p className="eyebrow mb-3 text-haldi">№ 02 — The Lookbook</p>
            <h2 id="lookbook-title" className="display-lg max-w-2xl">Pieces that left <em>her table</em> this season.</h2>
          </div>
          <Link href="/portfolio" className="hover-underline hidden text-sm font-semibold md:block">All work →</Link>
        </div>
        <motion.ul ref={track} style={{ x: dist ? x : 0 }} className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-16 no-scrollbar md:w-max md:snap-none md:gap-12 md:overflow-visible md:px-10 md:pb-0">
          {featured.map((d, i) => (
            <li key={d.slug} className={`w-[78vw] shrink-0 snap-center md:w-[min(26vw,48vh)] ${i % 2 ? "md:mt-16" : ""}`}>
              <Link href={`/portfolio/${d.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={d.shots[0].src} alt={d.shots[0].alt} fill sizes="(min-width:768px) 26vw, 78vw" placeholder="blur" className="object-cover transition duration-[1.2s] group-hover:scale-105" />
                  <span className="absolute left-4 top-4 font-display text-6xl italic text-khadi/90 mix-blend-difference">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="mt-4 flex items-baseline justify-between border-b border-dashed border-khadi/25 pb-3">
                  <h3 className="font-display text-3xl group-hover:italic">{d.name}</h3>
                  <span className="font-hand text-haldi">{d.meaning}</span>
                </div>
                <p className="mt-3 max-w-sm text-sm text-khadi/70 md:line-clamp-2">{d.summary}</p>
              </Link>
            </li>
          ))}
          <li className="flex w-[70vw] shrink-0 snap-center items-center md:w-[22vw]">
            <Link href="/portfolio" className="group flex aspect-square w-full flex-col items-center justify-center rounded-full border border-dashed border-khadi/40 text-center transition hover:bg-haldi hover:text-kohl">
              <span className="font-display text-4xl italic">See every piece</span>
              <span className="mt-2 text-2xl transition group-hover:translate-x-2">→</span>
            </Link>
          </li>
        </motion.ul>
      </div>
    </section>
  );
}
