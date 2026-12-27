"use client";
import { motion } from "motion/react";
import { useApp } from "./App";

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
    </svg>
  );
}

export function JholaIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4.5 10h15l-1.2 10.2a1 1 0 0 1-1 .8H6.700a1 1 0 0 1-1-.8L4.500 10Z" />
      <path d="M7 10C7 5 9 2.500 12 2.500S17 5 17 10" />
      <path d="M7.500 14h9" strokeDasharray="2 2" />
    </svg>
  );
}

export function BagButton({ slug, className = "", big = false }: { slug: string; className?: string; big?: boolean }) {
  const { bag, toggle, lang } = useApp();
  const on = bag.includes(slug);
  const label = on ? (lang === "hi" ? "झोले में है" : "In your jhola") : lang === "hi" ? "झोले में डालें" : "Put in jhola";
  return (
    <button type="button" aria-pressed={on} onClick={(e) => { e.preventDefault(); toggle(slug, on ? null : e.currentTarget); }} className={`btn ${on ? "" : "btn-thread"} ${big ? "text-lg" : ""} ${className}`}>
      <JholaIcon className="h-5 w-5" />
      {label}
    </button>
  );
}

export function Sewn({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((w, i) => (
          <span key={i} className="inline-block overflow-hidden px-[.03em] pb-[.16em] pt-[.12em] align-bottom -my-[.12em]">
            <motion.span className="inline-block origin-bottom-left" initial={{ y: "112%", rotate: 7 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.85, delay: i * 0.055, ease: [0.2, 0.9, 0.25, 1] }}>
              {w}
            </motion.span>
            &nbsp;
          </span>
        ))}
      </span>
    </span>
  );
}

export function SeamDraw({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  const id = flip ? "seam-b" : "seam-a";
  const d = flip ? "M0 60C160 10 260 110 420 60S700 0 860 60s260 60 340 0" : "M0 40C140 110 280 0 440 56s260 60 420 0 240-40 340 10";
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} fill="none" aria-hidden>
      <mask id={id}>
        <motion.path d={d} stroke="#fff" strokeWidth="14" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: "easeInOut" }} />
      </mask>
      <path d={d} mask={`url(#${id})`} stroke="var(--thread)" strokeWidth="5" strokeDasharray="20 11" strokeLinecap="round" />
    </svg>
  );
}
