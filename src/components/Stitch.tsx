"use client";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";

export function ScrollStitch({ d, className = "", color = "var(--color-sindoor)", viewBox = "0 0 1200 400" }: { d: string; className?: string; color?: string; viewBox?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 30%"] });
  const length = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} className={className} aria-hidden>
      <svg viewBox={viewBox} className="h-full w-full" fill="none" preserveAspectRatio="none">
        <motion.path d={d} stroke={color} strokeWidth="2" strokeDasharray="10 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: reduce ? 1 : length }} />
      </svg>
    </div>
  );
}

export function DrawStitch({ d, className = "", color = "var(--color-sindoor)", viewBox = "0 0 400 120", delay = 0.4 }: { d: string; className?: string; color?: string; viewBox?: string; delay?: number }) {
  return (
    <svg viewBox={viewBox} className={className} fill="none" aria-hidden>
      <motion.path
        d={d}
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

export function StitchRule({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`stitch-x h-2 w-full opacity-40 ${className}`} />;
}
