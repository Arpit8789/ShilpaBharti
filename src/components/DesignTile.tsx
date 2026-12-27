"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Design } from "@/content/designs";
import { collectionBySlug } from "@/content/collections";

export function DesignTile({ d, index = 0, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", tall = false }: { d: Design; index?: number; sizes?: string; tall?: boolean }) {
  const shot = d.shots[0];
  const cat = collectionBySlug(d.categories[0]);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.7, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link href={`/portfolio/${d.slug}`} className="block" aria-label={`${d.name} — view design`}>
        <div className={`relative overflow-hidden bg-khadi-deep ${tall ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
          <Image src={shot.src} alt={shot.alt} fill sizes={sizes} placeholder="blur" className="object-cover transition duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" />
          <div className="absolute inset-0 bg-gradient-to-t from-kohl/55 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="absolute inset-3 border border-dashed border-khadi/0 transition-colors duration-700 group-hover:border-khadi/70" />
          <div className="absolute bottom-4 left-4 flex gap-1.5">
            {d.palette.map((c) => <span key={c} className="h-3 w-3 rounded-full ring-1 ring-khadi/60" style={{ background: c }} />)}
          </div>
          <span className="absolute right-4 top-4 translate-y-2 rounded-full bg-khadi px-3 py-1 text-[0.65rem] font-bold uppercase tracking-widest opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">View ↗</span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl leading-none transition-colors group-hover:text-sindoor">{d.name}</h3>
            <p className="mt-1 font-hand text-sm text-thread">{d.meaning}</p>
          </div>
          <p className="eyebrow pt-1.5 text-right text-kohl/50">{cat?.title}</p>
        </div>
      </Link>
    </motion.article>
  );
}
