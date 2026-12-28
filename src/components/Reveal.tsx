"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Design } from "@/content/designs";
import { href } from "@/lib/i18n";
import { useApp } from "./App";
import { BagButton } from "./Bits";

export function Tile({ d, tall = false, priority = false }: { d: Design; tall?: boolean; priority?: boolean }) {
  const { lang, t } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.article
      layout
      data-piece
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.2, 0.9, 0.25, 1] }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        ref.current.style.transform = `perspective(900px) rotateY(${x * 16}deg) rotateX(${-y * 12}deg) scale(1.06)`;
      }}
      onPointerLeave={() => { if (ref.current) ref.current.style.transform = ""; }}
      className={`group relative flex flex-col ${d.ink === "light" ? "text-mist" : "text-jamun"}`}
      style={{ backgroundColor: d.world }}
    >
      <Link href={href(lang, `/portfolio/${d.slug}`)} className="flex flex-1 flex-col p-5 md:p-7">
        <div ref={ref} className={`relative transition-transform duration-300 ease-out ${tall ? "h-[420px] md:h-[600px]" : "h-[230px] md:h-[320px]"}`}>
          <Image src={d.shots[0].src} alt={t(d.shots[0].alt)} fill priority={priority} sizes="(min-width:1024px) 50vw, 100vw" className="object-contain" />
        </div>
        {d.aiStyled && <AiTag />}
        <h3 className="mt-4 text-[clamp(2.2rem,4.6vw,4rem)]">{t(d.name)}</h3>
        <p className="text-lg">{t(d.meaning)}</p>
      </Link>
      <div className="px-5 pb-6 md:px-7"><BagButton slug={d.slug} /></div>
    </motion.article>
  );
}

export function AiTag() {
  const { t } = useApp();
  return <p className="mt-3 self-start bg-jamun px-3 py-1.5 font-semibold text-mist">{t({ en: "AI-made picture of an idea, not a finished piece", hi: "AI से बनी तस्वीर, तैयार कपड़ा नहीं" })}</p>;
}

export function Video({ name, label, className = "" }: { name: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const { t } = useApp();
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video ref={ref} src={`/media/${name}.mp4`} poster={`/media/${name}.jpg`} muted loop playsInline preload="none" aria-label={label} onPlay={() => setOn(true)} onPause={() => setOn(false)} className="absolute inset-0 h-full w-full object-cover" />
      <button onClick={() => { const v = ref.current!; if (v.paused) v.play(); else v.pause(); }} className="absolute bottom-3 left-3 min-h-11 bg-jamun px-4 font-semibold text-mist">{on ? t({ en: "Pause", hi: "रोकें" }) : t({ en: "Play", hi: "चलाएँ" })}</button>
    </div>
  );
}

export function Loupe({ d }: { d: Design }) {
  const { t, lang } = useApp();
  const [i, setI] = useState(0);
  const [p, setP] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const s = d.shots[i];
  const box = useRef<HTMLDivElement>(null);
  const at = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    setP({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
  };
  const R = 95;
  const Z = 2.6;
  return (
    <div data-piece>
      <div ref={box} onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons) && at(e)} onPointerDown={at} onPointerUp={(e) => e.pointerType !== "mouse" && setP(null)} onPointerLeave={() => setP(null)} onPointerCancel={() => setP(null)} className="relative h-[46vh] min-h-[320px] cursor-none touch-pan-y md:h-[74vh]">
        <motion.div key={i} initial={{ opacity: 0, rotate: -5, y: -30 }} animate={{ opacity: 1, rotate: 0, y: 0 }} transition={{ type: "spring", stiffness: 70, damping: 9 }} className="absolute inset-0 origin-top">
          <Image src={s.src} alt={t(s.alt)} fill priority draggable={false} sizes="(min-width:1024px) 62vw, 100vw" quality={85} className="object-contain" />
        </motion.div>
        {p && (
          <div aria-hidden className="pointer-events-none absolute overflow-hidden rounded-full border-[7px] border-[#eab04a] shadow-[0_18px_40px_-10px_rgba(36,8,31,.7)]" style={{ width: R * 2, height: R * 2, left: p.x - R, top: p.y - R, background: d.world }}>
            <div className="absolute" style={{ width: p.w * Z, height: p.h * Z, left: -p.x * Z + R - 7, top: -p.y * Z + R - 7 }}>
              <Image src={s.src} alt="" fill sizes="1500px" quality={85} className="object-contain" />
            </div>
          </div>
        )}
      </div>
      <p className="mt-2 text-center">{lang === "hi" ? "लेंस घुमाइए, टाँके पास से देखिए" : "Move the glass over it to see the stitching"}</p>
      {d.shots.length > 1 && (
        <div className="mt-4 flex justify-center gap-3">
          {d.shots.map((x, k) => (
            <button key={k} onClick={() => setI(k)} aria-pressed={k === i} aria-label={t(x.alt)} className={`relative h-20 w-24 border-2 border-dashed transition-transform hover:-translate-y-1 ${k === i ? "border-current" : "border-transparent"}`}>
              <Image src={x.src} alt="" fill sizes="96px" className="object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
