"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { collections } from "@/content/collections";
import { designsIn } from "@/content/designs";

export function CollectionIndex() {
  const [hover, setHover] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });
  const current = hover ? designsIn(hover as never)[0]?.shots[0] : undefined;

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setHover(null)}
    >
      <ol className="border-t border-dashed border-kohl/30">
        {collections.map((c, i) => {
          const count = designsIn(c.slug).length;
          return (
            <li key={c.slug} onMouseEnter={() => setHover(c.slug)} className="border-b border-dashed border-kohl/30">
              <Link href={`/collections/${c.slug}`} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-5 md:grid-cols-[4rem_1.3fr_1fr_auto] md:py-7">
                <span className="font-hand text-thread">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-3xl leading-none transition-all duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-sindoor md:text-6xl">
                  {c.title}
                </span>
                <span className="hidden text-sm text-kohl/60 md:block">{c.line}</span>
                <span className="flex items-center gap-3 text-sm">
                  <span lang="hi" className="font-hand text-lg text-thread">{c.hindi}</span>
                  <span className="eyebrow text-kohl/45">{count ? `${count} ${count === 1 ? "piece" : "pieces"}` : "made to order"}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <motion.div style={{ x: sx, y: sy }} className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block">
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={hover}
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative -ml-32 -mt-48 h-72 w-56 overflow-hidden border-[6px] border-paper shadow-2xl"
            >
              <Image src={current.src} alt="" fill sizes="224px" className="object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
