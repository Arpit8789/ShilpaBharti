"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { railDesigns as items } from "@/content/designs";
import { href } from "@/lib/i18n";
import { useApp } from "./App";
import { BagButton } from "./Bits";

const wide = (s: string) => !["chinar", "arghya", "tesu", "latkan"].includes(s);

function Hanger({ wood }: { wood: boolean }) {
  return (
    <svg viewBox="0 0 300 130" className="absolute left-1/2 top-0 w-[min(52%,300px)] -translate-x-1/2" fill="none" aria-hidden>
      <path d="M150 74V52c0-9 17-10 17-25 0-11-8-18-17-18s-17 7-17 16" stroke="#d9d5e2" strokeWidth="7" strokeLinecap="round" />
      {wood && <path d="M18 122c40-30 92-48 132-48s92 18 132 48" stroke="#8a3c1c" strokeWidth="17" strokeLinecap="round" />}
      {wood && <path d="M24 117c40-27 88-42 126-42" stroke="#c76a3a" strokeWidth="4" strokeLinecap="round" />}
    </svg>
  );
}

export function Rail() {
  const { lang, t } = useApp();
  const hi = lang === "hi";
  const wrap = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const st = useRef({ x: 0, v: 0, goal: null as number | null, drag: false, px: 0, moved: 0, a: items.map(() => 0), w: items.map(() => 0), gap: 600, seen: false });
  const [cur, setCur] = useState(0);
  const curRef = useRef(0);

  useEffect(() => {
    const s = st.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const size = () => {
      const w = wrap.current?.clientWidth ?? 1200;
      s.gap = w < 700 ? w * 0.86 : Math.min(760, w * 0.5);
    };
    size();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const pv = s.v;
      const max = (items.length - 1) * s.gap;
      if (!s.drag) {
        if (s.goal !== null) {
          s.v += ((s.goal - s.x) * 42 - s.v * 10.5) * dt;
          if (Math.abs(s.goal - s.x) < 0.4 && Math.abs(s.v) < 4) { s.x = s.goal; s.v = 0; }
        } else s.v *= Math.exp(-3 * dt);
        s.x += s.v * dt;
        if (s.x < 0 || s.x > max) s.goal = Math.max(0, Math.min(max, s.x));
      }
      const acc = Math.max(-9000, Math.min(9000, (s.v - pv) / Math.max(dt, 0.004)));
      const c = Math.max(0, Math.min(items.length - 1, Math.round(s.x / s.gap)));
      if (c !== curRef.current) { curRef.current = c; setCur(c); }
      els.current.forEach((el, i) => {
        if (!el) return;
        const off = i * s.gap - s.x;
        const vis = Math.abs(off) < s.gap * 2.4;
        el.style.visibility = vis ? "visible" : "hidden";
        if (!vis) return;
        const k = 26 + (i % 4) * 5;
        s.w[i] += (-k * s.a[i] - 1.5 * s.w[i] + acc * 0.0014) * dt;
        s.a[i] = Math.max(-0.42, Math.min(0.42, s.a[i] + s.w[i] * dt));
        const f = Math.min(1, Math.abs(off) / s.gap);
        const breeze = calm ? 0 : Math.sin(now / 1500 + i * 1.7) * 0.012;
        el.style.transform = `translate3d(${off}px,0,0) rotate(${calm ? 0 : s.a[i] + breeze}rad) scale(${1 - f * 0.2})`;
        el.style.opacity = `${1 - f * 0.25}`;
        el.style.zIndex = `${10 - Math.round(f * 5)}`;
      });
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
        if (!s.seen && !calm) { s.seen = true; s.w = s.w.map((_, i) => (i % 2 ? 1.6 : -1.9)); }
      }
    }, { threshold: 0.05 });
    const node = wrap.current!;
    io.observe(node);
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      s.goal = null;
      s.v += e.deltaX * 14;
      clearTimeout(settle);
      settle = setTimeout(snap, 160);
    };
    let settle: ReturnType<typeof setTimeout>;
    const snap = () => { s.goal = Math.max(0, Math.min(items.length - 1, Math.round((s.x + s.v * 0.22) / s.gap))) * s.gap; };
    const move = (e: PointerEvent) => {
      if (!s.drag) return;
      const dx = e.clientX - s.px;
      s.px = e.clientX;
      s.moved += Math.abs(dx);
      s.x -= dx;
      s.v = s.v * 0.6 - dx * 60 * 0.4;
    };
    const up = () => { if (s.drag) { s.drag = false; snap(); } };
    node.addEventListener("wheel", wheel, { passive: false });
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      io.disconnect();
      node.removeEventListener("wheel", wheel);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      removeEventListener("resize", size);
    };
  }, []);

  const go = useCallback((i: number) => {
    const s = st.current;
    s.goal = Math.max(0, Math.min(items.length - 1, i)) * s.gap;
  }, []);
  const d = items[cur];
  const light = d.ink === "light";

  return (
    <section aria-labelledby="rail-h" className={`relative overflow-hidden pb-10 pt-8 md:pt-6 transition-colors duration-700 ${light ? "text-mist" : "text-jamun"}`} style={{ backgroundColor: d.world }}>
      <div className="flex flex-wrap items-end justify-between gap-4 gutter">
        <h2 id="rail-h" className="h-mid max-w-[18ch] lg:max-w-none">{hi ? "उनकी अलगनी से। पकड़िए और खींचिए।" : "Straight off her rail. Grab it and pull."}</h2>
        <div className="flex gap-2">
          <button onClick={() => go(cur - 1)} disabled={cur === 0} aria-label={hi ? "पिछला" : "Previous"} className="chip !min-w-14 text-xl disabled:opacity-35">←</button>
          <button onClick={() => go(cur + 1)} disabled={cur === items.length - 1} aria-label={hi ? "अगला" : "Next"} className="chip !min-w-14 text-xl disabled:opacity-35">→</button>
        </div>
      </div>
      <div
        ref={wrap}
        role="group"
        aria-roledescription={hi ? "कपड़ों की अलगनी" : "clothes rail"}
        aria-label={hi ? "शिल्पा के बनाए कपड़े" : "Garments made by Shilpa"}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); }}
        onPointerDown={(e) => { const s = st.current; s.drag = true; s.px = e.clientX; s.moved = 0; s.goal = null; s.v = 0; }}
        onDragStart={(e) => e.preventDefault()}
        className="relative mt-6 h-[min(42vh,350px)] md:h-[min(52vh,540px)] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        <div aria-hidden className="absolute inset-x-0 top-[6px] z-20 h-[14px] bg-[linear-gradient(#fff,#b9b2c8_45%,#6f667e)] shadow-[0_10px_16px_-6px_rgba(36,8,31,.5)]" />
        {items.map((x, i) => (
          <div key={x.slug} data-piece ref={(el) => { els.current[i] = el; }} className="rail-img absolute inset-0 mx-auto w-[min(92vw,820px)]" aria-hidden={i !== cur}>
            <Hanger wood={wide(x.slug) || x.slug === "chinar" || x.slug === "tesu"} />
            <Link href={href(lang, `/portfolio/${x.slug}`)} tabIndex={-1} draggable={false} aria-label={t(x.name)} onClick={(e) => { if (st.current.moved > 8) e.preventDefault(); else if (i !== cur) { e.preventDefault(); go(i); } }} className={`absolute inset-x-0 bottom-0 ${x.slug === "latkan" || x.slug === "arghya" ? "top-[40px]" : "top-[58px]"}`}>
              <Image src={x.shots[0].src} alt={i === cur ? t(x.shots[0].alt) : ""} fill draggable={false} sizes="(min-width:900px) 820px, 92vw" className="object-contain object-top" />
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-4 min-h-[300px] gutter md:min-h-[210px]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={d.slug} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.28 }} className="grid items-end gap-5 md:grid-cols-[1fr_minmax(0,460px)] lg:pr-[180px]">
            <div>
              <h3 className="text-[clamp(3rem,min(8vw,13vh),7.5rem)] !leading-[1.05]">{t(d.name)}</h3>
              <p className="text-xl">{t(d.meaning)}</p>
            </div>
            <div>
              <p className="pr-14 text-lg md:pr-0">{t(d.summary)}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href={href(lang, `/portfolio/${d.slug}`)} className="btn">{hi ? "पास से देखें" : "Look closer"}</Link>
                <span data-piece className="contents"><Image src={d.shots[0].src} alt="" width={90} height={60} className="pointer-events-none fixed left-1/2 top-1/3 -z-10 w-40 opacity-0" /><BagButton slug={d.slug} /></span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
