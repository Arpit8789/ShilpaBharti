"use client";
import { motion } from "motion/react";
import { steps } from "@/content/process";
import { useApp } from "./App";

const P = { fill: "none", stroke: "currentColor", strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const icons: Record<string, string[]> = {
  idea: ["M60 20h80v160H60z", "M75 45h50M75 62h30", "M100 95c-22-26-52 6 0 40 52-34 22-66 0-40z"],
  fabric: ["M30 60c30-22 50 22 80 0s40 0 60 0v90c-20 0-30 22-60 0s-50 22-80 0z", "M30 90c30-22 50 22 80 0s40 0 60 0", "M30 120c30-22 50 22 80 0s40 0 60 0"],
  tape: ["M80 34a52 52 0 1 0 .1 0", "M80 70a16 16 0 1 0 .1 0", "M80 138h104v-34h-54", "M112 138v-14M130 138v-20M148 138v-14M166 138v-20"],
  chalk: ["M100 30c-22 0-20 26-46 34l12 40-12 66h92l-12-66 12-40c-26-8-24-34-46-34z", "M78 62c4 40 40 40 44 0", "M54 136h92"],
  scissors: ["M60 150a22 22 0 1 0 .1 0M140 150a22 22 0 1 0 .1 0", "M70 132 136 24M130 132 64 24", "M100 84v.5"],
  latkan: ["M100 16v34", "M100 50l34 36-34 36-34-36z", "M100 122l26 56c-16 10-36 10-52 0z", "M100 70l14 16-14 16-14-16z"],
  gift: ["M40 70h120v100H40z", "M40 104h120M100 70v100", "M100 70c-50-50-60 0 0 0 60 0 50-50 0 0z"],
};

export function ProcessCloth({ short = false }: { short?: boolean }) {
  const { t } = useApp();
  return (
    <ol>
      {steps.map((s, i) => (
        <li key={s.icon} className="sticky top-0" style={{ zIndex: i, color: s.ink === "light" ? "#ece4fb" : "#24081f" }}>
          <div style={{ backgroundColor: s.color }} className={`relative flex items-center ${short ? "min-h-[62vh]" : "min-h-[78vh]"}`}>
            <span aria-hidden className="absolute inset-x-0 -top-[19px] h-5" style={{ background: `radial-gradient(circle at 50% 100%, ${s.color} 19px, transparent 20px) 50% 0 / 40px 20px repeat-x` }} />
            <div className="grid w-full items-center gap-6 py-14 gutter md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <div>
                <h3 className="h-big">{t(s.title)}</h3>
                <p className="mt-5 max-w-[40ch] text-xl md:text-2xl">{t(s.body)}</p>
              </div>
              <svg viewBox="0 0 200 200" className="mx-auto h-[26vh] w-full max-w-[440px] md:h-[46vh]" aria-hidden>
                {icons[s.icon].map((d, k) => (
                  <motion.path key={k} d={d} {...P} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.3, delay: k * 0.3, ease: "easeInOut" }} />
                ))}
              </svg>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
