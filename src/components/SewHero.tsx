"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MachineHandle } from "@/lib/machine";
import { site } from "@/config/site";
import { href } from "@/lib/i18n";
import { createSound } from "@/lib/sound";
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
  const audio = useRef<ReturnType<typeof createSound> | null>(null);
  const run = useRef(false);
  const downAt = useRef(0);
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState(false);
  const [n, setN] = useState(0);
  const mx = useMotionValue(0);
  const wx = useSpring(useTransform(mx, [-1, 1], [26, -26]), { stiffness: 60, damping: 18 });
  const first = useRef(thread);

  const start = useCallback(() => {
    run.current = true;
    setOn(true);
    api.current?.setSpeed(1);
    navigator.vibrate?.(12);
    try {
      audio.current ??= createSound();
      audio.current.start(() => api.current?.pace() ?? { speed: 0.1, turn: 0 });
    } catch {}
  }, []);

  const stop = useCallback(() => {
    if (!run.current) return;
    run.current = false;
    setOn(false);
    downAt.current = 0;
    api.current?.setSpeed(matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.1);
    audio.current?.stop();
  }, []);
  const flip = useCallback(() => (run.current ? stop() : start()), [start, stop]);

  useEffect(() => {
    let dead = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const boot = async () => {
      audio.current ??= createSound();
      try {
        await document.fonts.ready;
        const { createMachine } = await import("@/lib/machine");
        if (dead || !cv.current) return;
        api.current = createMachine(cv.current, { text: hi ? site.nameHi : site.name, thread: threads[first.current].hex, still, onStitch: () => { if (run.current) setN((x) => x + 1); }, onReady: () => setReady(true) });
      } catch {
        setReady(false);
      }
    };
    const id = "requestIdleCallback" in window ? requestIdleCallback(boot, { timeout: 900 }) : setTimeout(boot, 300);
    const io = new IntersectionObserver(([e]) => { api.current?.setRunning(e.isIntersecting); if (!e.isIntersecting) stop(); });
    if (sec.current) io.observe(sec.current);
    let ly = scrollY;
    let to: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      const v = Math.min(0.85, Math.abs(scrollY - ly) / 45);
      ly = scrollY;
      if (run.current || still) return;
      api.current?.setSpeed(Math.max(0.1, v));
      clearTimeout(to);
      to = setTimeout(() => !run.current && api.current?.setSpeed(0.1), 140);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      dead = true;
      if ("cancelIdleCallback" in window) cancelIdleCallback(id as number);
      else clearTimeout(id);
      clearTimeout(to);
      io.disconnect();
      removeEventListener("scroll", onScroll);
      run.current = false;
      setOn(false);
      api.current?.dispose();
      api.current = null;
      audio.current?.dispose();
      audio.current = null;
    };
  }, [hi, stop]);

  useEffect(() => api.current?.setThread(threads[thread].hex), [thread, ready]);

  const press = (at: number) => {
    if (run.current) return stop();
    start();
    downAt.current = at;
  };
  useEffect(() => {
    const up = (e: Event) => {
      audio.current?.resume();
      if (downAt.current && e.timeStamp - downAt.current > 350) stop();
      downAt.current = 0;
    };
    const cancel = () => { if (downAt.current) stop(); };
    const hidden = () => { if (document.hidden) stop(); };
    addEventListener("pointerup", up);
    addEventListener("keyup", up);
    addEventListener("pointercancel", cancel);
    addEventListener("blur", stop);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      removeEventListener("pointerup", up);
      removeEventListener("keyup", up);
      removeEventListener("pointercancel", cancel);
      removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [stop]);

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
      className="relative h-[100svh] min-h-[610px] overflow-hidden bg-lilac"
    >
      <motion.p aria-hidden style={{ x: wx }} className={`absolute hidden whitespace-nowrap font-display text-white lg:block ${hi ? "left-[13vw] top-[7%] text-[min(27vw,31vh)] leading-[1.25]" : "left-[4vw] top-[11%] text-[min(36vh,calc((45vw+clamp(0px,50vw-73.4vh,30.7vh)-15vh)/3.45))] leading-none"}`}>
        {hi ? site.nameHi : site.name}
      </motion.p>
      <div className="absolute inset-x-0 bottom-[164px] top-0 overflow-hidden lg:bottom-0">
        <Image src={poster} alt="" priority sizes="240vh" className={`absolute left-[calc(50%+clamp(0px,50vw-73.4vh,30.7vh))] top-0 hidden h-full w-auto max-w-none -translate-x-1/2 transition-opacity duration-500 lg:block ${ready ? "opacity-0" : ""}`} />
        <Image src={posterTall} alt="" priority sizes="100vw" className={`absolute left-0 top-0 h-auto w-full transition-opacity duration-500 lg:hidden ${ready ? "opacity-0" : ""}`} />
        <canvas ref={cv} aria-hidden onClick={flip} className={`absolute inset-0 h-full w-full cursor-pointer transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />
      </div>
      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between lg:justify-end lg:gap-4 lg:pb-7 lg:pl-[clamp(18px,4.5vw,72px)]">
        <div className="px-[18px] pt-[78px] lg:max-w-[min(26vw,430px)] lg:p-0">
          <h1 className="text-[10vw] leading-[1.06] lg:whitespace-nowrap lg:text-[clamp(2rem,min(6vw-26px,14vh-46px),4.2rem)]">{hi ? <>लोग पूछेंगे,<br />“किसने सिला?”</> : <>They will ask<br />who made it.</>}</h1>
          <p className="mt-1.5 max-w-[36ch] text-[4.6vw] font-semibold leading-snug lg:mt-3 lg:text-xl">{hi ? "मुस्कुराकर कहिएगा, शिल्पा ने।" : "Smile, and say Shilpa did."}</p>
          <p className="mt-1 hidden max-w-[38ch] text-base min-[1180px]:block">{hi ? "हर ब्लाउज़, सूट और लहंगा वो ख़ुद सोचती, काटती और सिलती हैं। सिर्फ़ आपकी नाप पर।" : "She designs, cuts and stitches every blouse, suit and lehenga herself, to your measurements."}</p>
        </div>
        <div className="pointer-events-auto relative h-[164px] bg-mist px-[18px] pt-4 lg:h-auto lg:w-[330px] lg:bg-transparent lg:p-0">
          <span aria-hidden className="seam absolute inset-x-0 top-0 text-[var(--color-genda)] lg:hidden" />
          <button
            type="button"
            aria-pressed={on}
            onPointerDown={(e) => { if (e.button === 0) press(e.timeStamp); }}
            onContextMenu={(e) => e.preventDefault()}
            onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) press(e.timeStamp); } }}
            onClick={(e) => { if (e.detail === 0 && !downAt.current) flip(); }}
            className="relative block h-[66px] w-full touch-pan-y select-none [perspective:500px] lg:h-[70px]"
          >
            <span aria-hidden className="absolute inset-x-2 -bottom-1 h-4 rounded-full bg-jamun/35 blur-[6px]" />
            <span className="absolute inset-0 grid origin-bottom place-items-center rounded-[18px] bg-jamun transition-transform duration-200" style={{ transform: on ? "rotateX(26deg) translateY(3px)" : "rotateX(8deg)" }}>
              <span aria-hidden className="absolute inset-2 rounded-[12px] border-2 border-[#eab04a]" style={{ backgroundImage: "repeating-linear-gradient(90deg,#eab04a 0 2px,transparent 2px 15px)" }} />
              <span className="relative flex min-w-[210px] items-center justify-center gap-2.5 rounded-full bg-[var(--thread)] px-6 py-2 text-lg font-bold leading-tight text-[var(--thread-ink)]">
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden>{on ? <rect x="2" y="2" width="12" height="12" rx="2" /> : <path d="M3 1.500v13l11-6.500z" />}</svg>
                {on ? (hi ? "मशीन रोकें" : "Stop the machine") : hi ? "मशीन चलाएँ" : "Start the machine"}
              </span>
            </span>
          </button>
          <div className="mt-2 flex items-center gap-3 lg:mt-3 lg:flex">
            <Spools value={thread} onChange={setThread} />
            <p className="absolute -top-12 right-[14px] rounded-full bg-lilac px-3 py-0.5 text-lg lg:bg-transparent lg:p-0 font-semibold tabular-nums lg:static lg:whitespace-nowrap lg:text-base">
              {n >= 30 && !on ? <Link href={href(lang, "/custom")} className="link">{hi ? "अब अपना डिज़ाइन करें" : "Now design your own"}</Link> : n === 0 ? (hi ? "धागा चुनिए" : "Pick a thread") : hi ? `${n} टाँके` : `${n} stitches`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
