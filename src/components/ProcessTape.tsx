"use client";
import { motion } from "motion/react";
import { steps } from "@/content/process";

export function ProcessTape({ full = false }: { full?: boolean }) {
  return (
    <ol className="relative">
      <div aria-hidden className="absolute bottom-0 left-[15px] top-0 w-[10px] bg-haldi md:left-[calc(50%-5px)]" style={{ backgroundImage: "repeating-linear-gradient(180deg, rgb(23 21 28/.5) 0 1px, transparent 1px 8px), repeating-linear-gradient(180deg, rgb(23 21 28/.9) 0 1.5px, transparent 1.5px 40px)" }} />
      {steps.map((s, i) => (
        <motion.li
          key={s.no}
          initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`relative grid pb-14 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right"}`}
        >
          <span aria-hidden className={`absolute left-[6px] top-1 h-7 w-7 rounded-full border-2 border-kohl bg-khadi ${i % 2 ? "md:-left-[14px]" : "md:left-auto md:-right-[14px]"}`}>
            <span className="absolute inset-[5px] rounded-full bg-sindoor" />
          </span>
          <span className="font-hand text-sm text-thread">step {s.no} · <span lang="hi">{s.hindi}</span></span>
          <h3 className="mt-1 font-display text-3xl md:text-4xl">{s.title}</h3>
          {full && <p className="mt-3 text-kohl/75 md:text-lg">{s.body}</p>}
          <span className="mt-2 font-hand text-sindoor">— {s.note}</span>
        </motion.li>
      ))}
    </ol>
  );
}
