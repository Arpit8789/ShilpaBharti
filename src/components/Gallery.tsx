"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Shot } from "@/content/designs";

export function Gallery({ shots, name }: { shots: Shot[]; name: string }) {
  const [i, setI] = useState(0);
  const shot = shots[i];
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden bg-khadi-deep md:aspect-[5/6]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={i} initial={{ clipPath: "inset(0 0 0 100%)" }} animate={{ clipPath: "inset(0 0 0 0%)" }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} className="absolute inset-0">
            <Image src={shot.src} alt={shot.alt} fill priority={i === 0} placeholder="blur" sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <span className="absolute bottom-4 left-4 rounded-full bg-khadi/90 px-3 py-1 font-hand text-sm">{i + 1} / {shots.length}</span>
      </div>
      {shots.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto no-scrollbar" role="tablist" aria-label={`${name} photographs`}>
          {shots.map((s, k) => (
            <button key={k} role="tab" aria-selected={k === i} aria-label={`Photo ${k + 1}: ${s.alt}`} onClick={() => setI(k)} className={`relative h-20 w-20 shrink-0 overflow-hidden transition md:h-24 md:w-24 ${k === i ? "ring-2 ring-sindoor ring-offset-2 ring-offset-khadi" : "opacity-60 hover:opacity-100"}`}>
              <Image src={s.src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
