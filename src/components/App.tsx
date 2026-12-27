"use client";
import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { L, Lang } from "@/lib/i18n";

export const threads = [
  { hex: "#d5f03f", ink: "#24081f", name: { en: "Parrot", hi: "तोतिया" } },
  { hex: "#ff3d8b", ink: "#24081f", name: { en: "Rani pink", hi: "रानी" } },
  { hex: "#17c3c6", ink: "#24081f", name: { en: "Turquoise", hi: "फ़िरोज़ी" } },
  { hex: "#fff4dd", ink: "#24081f", name: { en: "Raw cotton", hi: "सूती सफ़ेद" } },
  { hex: "#4c3bff", ink: "#ffffff", name: { en: "Ink blue", hi: "स्याही नीला" } },
];

type Ctx = {
  lang: Lang;
  t: (l: L) => string;
  bag: string[];
  toggle: (slug: string, from?: HTMLElement | null) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  thread: number;
  setThread: (i: number) => void;
};
const C = createContext<Ctx | null>(null);
export const useApp = () => {
  const c = useContext(C);
  if (!c) throw new Error("AppProvider missing");
  return c;
};

const read = <T,>(k: string, d: T): T => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? "") as T;
  } catch {
    return d;
  }
};
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

export function flyTo(from: HTMLElement) {
  const img = from.closest("[data-piece]")?.querySelector("img");
  const goal = document.getElementById("jhola-button");
  if (!img || !goal || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = img.getBoundingClientRect();
  const b = goal.getBoundingClientRect();
  const g = img.cloneNode() as HTMLImageElement;
  Object.assign(g.style, { position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, zIndex: "95", pointerEvents: "none", objectFit: "contain", margin: "0", transform: "none" });
  document.body.append(g);
  const dx = b.left + b.width / 2 - a.left - a.width / 2;
  const dy = b.top + b.height / 2 - a.top - a.height / 2;
  g.animate([{ transform: "none" }, { transform: `translate(${dx * 0.35}px, ${dy * 0.2 - 70}px) scale(.55) rotate(-10deg)`, offset: 0.45 }, { transform: `translate(${dx}px, ${dy}px) scale(.05) rotate(24deg)`, opacity: 0.6 }], { duration: 850, easing: "cubic-bezier(.45,0,.3,1)" }).onfinish = () => {
    g.remove();
    goal.animate([{ transform: "scale(1)" }, { transform: "scale(1.25) rotate(-9deg)" }, { transform: "scale(.95) rotate(5deg)" }, { transform: "scale(1)" }], { duration: 480, easing: "ease-out" });
  };
}

export function AppProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [bag, setBag] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [thread, setT] = useState(0);

  useEffect(() => {
    setBag(read<string[]>("taanka-bag", []));
    setT(Math.min(threads.length - 1, read("taanka-thread", 0)));
  }, []);
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--thread", threads[thread].hex);
    r.setProperty("--thread-ink", threads[thread].ink);
  }, [thread]);

  const toggle = useCallback((slug: string, from?: HTMLElement | null) => {
    setBag((b) => {
      const has = b.includes(slug);
      const n = has ? b.filter((x) => x !== slug) : [...b, slug];
      write("taanka-bag", n);
      return n;
    });
    if (from) flyTo(from);
  }, []);
  const clear = useCallback(() => {
    setBag([]);
    write("taanka-bag", []);
  }, []);
  const setThread = useCallback((i: number) => {
    setT(i);
    write("taanka-thread", i);
  }, []);
  const v = useMemo<Ctx>(() => ({ lang, t: (l) => l[lang], bag, toggle, clear, open, setOpen, thread, setThread }), [lang, bag, toggle, clear, open, thread, setThread]);
  return (
    <MotionConfig reducedMotion="user">
      <C.Provider value={v}>{children}</C.Provider>
    </MotionConfig>
  );
}
