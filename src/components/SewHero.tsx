"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MachineHandle } from "@/lib/machine";
import { site } from "@/config/site";
import posterTall from "@/assets/machine-tall.webp";
import poster from "@/assets/machine.webp";
import { threads, useApp } from "./App";
import { Spools } from "./Header";

export function SewHero() {
  const { lang, thread, setThread } = useApp();
  const hi = lang === "hi";
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const api = useRef<MachineHandle | null>(null);
  const audio = useRef<{ ctx: AudioContext; buf: AudioBuffer } | null>(null);
  const muted = useRef(false);
  const held = useRef(false);
  const [mute, setMute] = useState(false);
  const [ready, setReady] = useState(false);
  const [down, setDown] = useState(false);
  const [n, setN] = useState(0);
  const mx = useMotionValue(0);
  const wx = useSpring(useTransform(mx, [-1, 1], [26, -26]), { stiffness: 60, damping: 18 });
  const first = useRef(thread);

  const click = useCallback((speed: number) => {
    const a = audio.current;
    if (!a || muted.current || !held.current) return;
    const s = a.ctx.createBufferSource();
    s.buffer = a.buf;
    s.playbackRate.value = 0.85 + Math.random() * 0.25;
    const f = a.ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 1500 + Math.random() * 500;
    const g = a.ctx.createGain();
    g.gain.value = 0.1 + speed * 0.12;
    s.connect(f).connect(g).connect(a.ctx.destination);
    s.start();
  }, []);

  useEffect(() => {
    let dead = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const boot = async () => {
      try {
        await document.fonts.ready;
        const { createMachine } = await import("@/lib/machine");
        if (dead || !cv.current) return;
        api.current = createMachine(cv.current, { text: hi ? site.nameHi : site.name, thread: threads[first.current].hex, still, onStitch: (c, s) => { setN(c); click(s); }, onReady: () => setReady(true) });
      } catch {
        setReady(false);
      }
    };
    const id = "requestIdleCallback" in window ? requestIdleCallback(boot, { timeout: 900 }) : setTimeout(boot, 300);
    const io = new IntersectionObserver(([e]) => api.current?.setRunning(e.isIntersecting));
    if (sec.current) io.observe(sec.current);
    let ly = scrollY;
    let to: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      const v = Math.min(0.85, Math.abs(scrollY - ly) / 45);
      ly = scrollY;
      if (held.current || still) return;
      api.current?.setSpeed(Math.max(0.1, v));
      clearTimeout(to);
      to = setTimeout(() => !held.current && api.current?.setSpeed(0.1), 140);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      dead = true;
      if ("cancelIdleCallback" in window) cancelIdleCallback(id as number);
      else clearTimeout(id);
      clearTimeout(to);
      io.disconnect();
      removeEventListener("scroll", onScroll);
      api.current?.dispose();
      api.current = null;
      audio.current?.ctx.close();
      audio.current = null;
    };
  }, [hi, click]);

  useEffect(() => api.current?.setThread(threads[thread].hex), [thread, ready]);

  const press = useCallback(() => {
    held.current = true;
    setDown(true);
    api.current?.setSpeed(1);
    if (!audio.current) {
      try {
        const ctx = new AudioContext();
        const buf = ctx.createBuffer(1, ctx.sampleRate * 0.06, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.009));
        audio.current = { ctx, buf };
      } catch {}
    } else audio.current.ctx.resume();
  }, []);
  const lift = useCallback(() => {
    if (!held.current) return;
    held.current = false;
    setDown(false);
    api.current?.setSpeed(matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.1);
  }, []);
  useEffect(() => {
    addEventListener("pointerup", lift);
    addEventListener("pointercancel", lift);
    addEventListener("blur", lift);
    return () => {
      removeEventListener("pointerup", lift);
      removeEventListener("pointercancel", lift);
      removeEventListener("blur", lift);
    };
  }, [lift]);

  return (
    <section
      ref={sec}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const x = (e.clientX / innerWidth) * 2 - 1;
        const y = (e.clientY / innerHeight) * 2 - 1;
        mx.set(x);
        api.current?.setPointer(x, y);
      }}
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-lilac"
    >
      <motion.p aria-hidden style={{ x: wx }} className={`absolute inset-x-0 hidden text-center font-display text-white md:block ${hi ? "top-[3%] text-[29vw] leading-[1.2]" : "top-[9%] text-[27vw] leading-none"}`}>
        {hi ? site.nameHi : site.name}
      </motion.p>
      <Image src={poster} alt="" priority sizes="240vh" className={`absolute left-1/2 top-0 hidden h-full w-auto max-w-none -translate-x-1/2 transition-opacity duration-500 md:block ${ready ? "opacity-0" : ""}`} />
      <Image src={posterTall} alt="" priority sizes="90vh" className={`absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 transition-opacity duration-500 md:hidden ${ready ? "opacity-0" : ""}`} />
      <canvas ref={cv} aria-hidden className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />
      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between gap-4 pb-6 pt-24 gutter md:justify-end md:pb-12">
        <div className="md:max-w-[min(29vw,430px)]">
          <h1 className="text-[clamp(2rem,3vw,3rem)]">{hi ? "एक औरत के हाथों सिला। एक औरत के लिए।" : "Sewn by one woman, for one woman at a time."}</h1>
          <p className="mt-3 hidden max-w-[36ch] text-lg md:block">{hi ? "शिल्पा हर ब्लाउज़, सूट और लहंगा ख़ुद सोचती हैं, ख़ुद काटती हैं और ख़ुद सिलती हैं।" : "Shilpa imagines, cuts and stitches every blouse, suit and lehenga herself."}</p>
        </div>
        <div className="pointer-events-auto flex flex-wrap items-end gap-x-6 gap-y-2">
          <button
            type="button"
            onPointerDown={press}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); press(); } }}
            onKeyUp={lift}
            onBlur={lift}
            aria-label={hi ? "पेडल दबाकर रखें और सिलाई करें" : "Press and hold the pedal to sew"}
            className="group relative h-[104px] w-[190px] touch-none select-none text-left [perspective:600px]"
          >
            <span className="absolute inset-x-1 bottom-0 h-4 rounded-full bg-jamun/35 blur-[6px]" />
            <span className="absolute inset-0 origin-bottom rounded-[20px] bg-jamun transition-transform duration-150" style={{ transform: down ? "rotateX(38deg) translateY(6px)" : "rotateX(14deg)" }}>
              <span className="absolute inset-3 rounded-[12px] border-2 border-[#eab04a]" style={{ backgroundImage: "repeating-linear-gradient(90deg,#eab04a 0 2px,transparent 2px 13px)" }} />
              <span className="absolute inset-x-6 top-1/2 grid -translate-y-1/2 place-items-center rounded-full bg-[var(--thread)] py-2 text-center text-[17px] font-bold leading-tight text-[var(--thread-ink)]">{hi ? "दबाकर रखें" : "Hold to sew"}</span>
            </span>
          </button>
          <div className="order-3 md:order-2">
            <p className="w-max bg-lilac px-2 font-semibold tabular-nums" aria-hidden>{n === 0 ? (hi ? "अपना धागा चुनिए" : "Pick your thread") : hi ? `आपने ${n} टाँके लगाए` : `${n} stitches by you`}</p>
            <Spools value={thread} onChange={setThread} />
          </div>
          <button onClick={() => { muted.current = !muted.current; setMute(muted.current); }} aria-pressed={!mute} className="link order-2 min-h-11 pb-3 md:order-3">{mute ? (hi ? "आवाज़ चालू" : "Sound on") : hi ? "आवाज़ बंद" : "Sound off"}</button>
        </div>
      </div>
    </section>
  );
}
