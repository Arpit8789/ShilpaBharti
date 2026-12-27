"use client";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import mor from "@/assets/cut/mor.webp";
import { useApp } from "./App";
import type { L } from "@/lib/i18n";

const stops: { x: number; y: number; z: number; h: L; p: L }[] = [
  { x: 50, y: 50, z: 1, h: { en: "Now come closer.", hi: "अब ज़रा पास आइए।" }, p: { en: "This is Mor Mahal, one of her blouses. Keep scrolling and lean in.", hi: "ये मोर महल है, उनका बनाया ब्लाउज़। स्क्रोल करते जाइए।" } },
  { x: 34, y: 57, z: 2.9, h: { en: "Two peacocks, face to face", hi: "आमने सामने दो मोर" }, p: { en: "The pattern is placed so the pair meets in the middle of the front.", hi: "बूटे को ऐसे रखा गया है कि जोड़ी ठीक सामने, बीच में मिले।" } },
  { x: 58, y: 50, z: 3, h: { en: "A pillar and an arch", hi: "एक खंभा, एक मेहराब" }, p: { en: "The palace runs across the whole width without losing a brick.", hi: "महल पूरी चौड़ाई में फैला है, एक ईंट भी इधर उधर नहीं।" } },
  { x: 47, y: 33, z: 2.7, h: { en: "The neck gets one clean line", hi: "गले पर बस एक साफ़ लकीर" }, p: { en: "Pale piping, turned to a soft point. Nothing more is needed.", hi: "हल्की पाइपिंग, बीच में हल्की सी नोक। इससे ज़्यादा कुछ नहीं चाहिए।" } },
  { x: 50, y: 86, z: 2.8, h: { en: "And the hem ends in sequins", hi: "और घेर पर सितारे" }, p: { en: "The border of the cloth becomes the border of the blouse.", hi: "कपड़े का बॉर्डर ही ब्लाउज़ का बॉर्डर बन जाता है।" } },
];
const at = stops.map((_, i) => i / (stops.length - 1));

export function Anatomy() {
  const { t } = useApp();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const z = useTransform(p, at, stops.map((s) => s.z));
  const fx = useTransform(p, at, stops.map((s) => s.x));
  const fy = useTransform(p, at, stops.map((s) => s.y));
  const x = useTransform([fx, z], ([a, k]: number[]) => `${(50 - a) * k}%`);
  const y = useTransform([fy, z], ([a, k]: number[]) => `${(50 - a) * k}%`);
  const ring = useTransform(p, [0.08, 0.2], [0, 1]);
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(stops.length - 1, Math.max(0, Math.round(v * (stops.length - 1))))));
  const s = stops[i];
  return (
    <section ref={ref} className="relative h-[420vh] bg-[#ffb21f]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-x-0 top-[6%] mx-auto flex h-[62%] items-center md:top-0 md:h-full md:w-[78vw] md:translate-x-[9vw]">
          <motion.div style={{ x, y, scale: z }} className="relative w-full">
            <Image src={mor} alt={t({ en: "Navy blouse embroidered with peacocks", hi: "मोर की कढ़ाई वाला नेवी ब्लाउज़" })} sizes="(min-width:768px) 1500px, 280vw" quality={82} className="w-full" />
          </motion.div>
        </div>
        <motion.svg style={{ scale: ring, opacity: ring }} viewBox="0 0 200 200" className="absolute left-1/2 top-[37%] h-[min(52vw,46vh)] w-[min(52vw,46vh)] -translate-x-1/2 -translate-y-1/2 md:left-[59%] md:top-1/2" fill="none" aria-hidden>
          <circle cx="100" cy="100" r="96" stroke="#24081f" strokeWidth="5" strokeDasharray="11 7" />
          <circle cx="100" cy="100" r="96" stroke="var(--thread)" strokeWidth="2.600" strokeDasharray="11 7" />
        </motion.svg>
        <div className="absolute bottom-0 left-0 w-full bg-jamun text-mist md:bottom-10 md:left-[4.5vw] md:w-[420px]">
          <div className="min-h-[250px] p-6 pr-24 md:min-h-[270px] md:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
                <h2 className="h-mid">{t(s.h)}</h2>
                <p className="mt-3 text-lg">{t(s.p)}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.div aria-hidden className="seam origin-left text-[var(--thread)]" style={{ clipPath: useTransform(scrollYProgress, (v) => `inset(0 ${100 - v * 100}% 0 0)`) }} />
        </div>
      </div>
    </section>
  );
}
