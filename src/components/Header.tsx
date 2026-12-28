"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { href, swapLang, type L } from "@/lib/i18n";
import { threads, useApp } from "./App";

export const nav: { path: string; label: L; color: string }[] = [
  { path: "/portfolio", label: { en: "Her work", hi: "उनका काम" }, color: "#ffb21f" },
  { path: "/collections", label: { en: "What she makes", hi: "क्या क्या बनता है" }, color: "#17c3c6" },
  { path: "/custom", label: { en: "Design your own", hi: "ख़ुद डिज़ाइन करें" }, color: "#d5f03f" },
  { path: "/process", label: { en: "How it works", hi: "कैसे बनता है" }, color: "#f7a8bd" },
  { path: "/about", label: { en: "Meet Shilpa", hi: "शिल्पा से मिलिए" }, color: "#ff8a4f" },
  { path: "/stories", label: { en: "Customer stories", hi: "ग्राहकों की बातें" }, color: "#bfe0d6" },
  { path: "/contact", label: { en: "Contact", hi: "संपर्क" }, color: "#d3c3f1" },
];

export function Logo() {
  const { lang } = useApp();
  return (
    <span className="flex items-center gap-1.5 sm:gap-2.5">
      <svg viewBox="0 0 44 44" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden>
        <path d="M6 13h32" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <path d="M27 6v24c0 6-2 9-4 12-1.500-4-2-7-2-12V6" fill="currentColor" />
        <ellipse cx="24" cy="10" rx="1.300" ry="3.400" fill="var(--thread)" />
        <path d="M24 10C10 12 4 22 11 28s14-4 6-8" stroke="var(--thread)" strokeWidth="2.600" fill="none" strokeLinecap="round" style={{ paintOrder: "stroke" }} />
      </svg>
      <span className="flex flex-col">
        <span className="font-display text-[1.35rem] leading-none sm:text-[1.6rem]">{lang === "hi" ? site.nameHi : site.name}</span>
        <span className="mt-0.5 whitespace-nowrap text-[11.5px] font-semibold leading-none sm:text-[13px]">{lang === "hi" ? site.fullNameHi : `by ${site.fullName}`}</span>
      </span>
    </span>
  );
}

export function Header() {
  const { lang, t, thread, setThread } = useApp();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [solid, setSolid] = useState(false);
  const home = path === "/" || path === "/hi" || path === "/en";
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const p = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - p) > 4) setHide(y > p && y > 300);
    setSolid(y > 80);
  });
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <motion.header animate={{ y: hide && !open ? "-120%" : 0 }} transition={{ duration: 0.4, ease: [0.2, 0.9, 0.25, 1] }} onFocus={() => setHide(false)} className="fixed inset-x-0 top-0 z-50 p-2 md:p-4">
        <div className={`flex items-center justify-between rounded-full py-2 pl-2 pr-1 sm:pl-4 sm:pr-2 transition-colors duration-300 ${solid || open || !home ? "bg-mist shadow-[0_8px_30px_-14px_rgba(36,8,31,.6)]" : ""}`}>
          <Link href={href(lang)} aria-label={lang === "hi" ? "टाँका, मुख्य पन्ना" : "Taanka, home"}><Logo /></Link>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative flex rounded-full bg-jamun p-1 font-semibold text-mist" role="group" aria-label="Language / भाषा">
              {(["en", "hi"] as const).map((l) => (
                <Link key={l} href={swapLang(path, l)} hrefLang={l} lang={l} scroll={false} aria-current={lang === l ? "true" : undefined} className={`relative grid h-10 min-w-11 place-items-center rounded-full px-2 max-[349px]:min-w-9 max-[349px]:px-1.5 sm:px-3 ${lang === l ? "text-[var(--thread-ink)]" : ""}`}>
                  {lang === l && <motion.span layoutId="lang" className="absolute inset-0 rounded-full bg-[var(--thread)]" />}
                  <span className="relative">{l === "en" ? "EN" : "हिंदी"}</span>
                </Link>
              ))}
            </div>
            <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu" className="btn !min-h-12 !px-4 max-[349px]:!px-3 sm:!px-5">{open ? t({ en: "Close", hi: "बंद" }) : t({ en: "Menu", hi: "मेन्यू" })}</button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" aria-label={t({ en: "Main", hi: "मुख्य" })} className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-jamun pt-20 md:pt-24" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { delay: 0.25 } }}>
            {nav.map((n, i) => (
              <motion.div key={n.path} className="min-h-[64px] flex-1" initial={{ x: i % 2 ? "100%" : "-100%" }} animate={{ x: 0 }} exit={{ x: i % 2 ? "100%" : "-100%" }} transition={{ duration: 0.55, delay: i * 0.035, ease: [0.2, 0.9, 0.25, 1] }}>
                <Link href={href(lang, n.path)} style={{ background: n.color }} className="group flex h-full items-center justify-between text-jamun gutter">
                  <span className="font-display text-[clamp(1.7rem,5.2vh,3.6rem)] leading-tight transition-transform duration-500 ease-silk group-hover:translate-x-6">{t(n.label)}</span>
                  <span className="seam w-0 transition-[width] duration-500 group-hover:w-[28vw]" aria-hidden />
                </Link>
              </motion.div>
            ))}
            <div className="flex flex-wrap items-center gap-4 py-4 text-mist gutter">
              <span>{t({ en: "Site thread", hi: "साइट का धागा" })}</span>
              <Spools value={thread} onChange={setThread} />
              <a className="link ml-auto" href={site.instagram.url} target="_blank" rel="noopener">@{site.instagram.handle}</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export function Spools({ value, onChange }: { value: number; onChange: (i: number) => void }) {
  const { t } = useApp();
  return (
    <div className="flex" role="radiogroup" aria-label={t({ en: "Thread colour", hi: "धागे का रंग" })}>
      {threads.map((s, i) => (
        <button key={s.hex} role="radio" aria-checked={i === value} aria-label={t(s.name)} title={t(s.name)} onClick={() => onChange(i)} className={`grid h-14 w-11 place-items-center transition-transform duration-300 ease-silk hover:-translate-y-1.5 ${i === value ? "-translate-y-1.5" : ""}`}>
          <svg viewBox="0 0 34 46" className="h-12 w-9" aria-hidden>
            <rect x="8" y="7" width="18" height="32" fill={s.hex} />
            {[12, 17, 22, 27, 32].map((y) => <path key={y} d={`M8 ${y + 2}l18-4`} stroke="#24081f" strokeOpacity=".28" strokeWidth="1.500" />)}
            <rect x="20" y="7" width="6" height="32" fill="#24081f" opacity=".16" />
            <rect x="3" y="2" width="28" height="7" rx="3" fill="#7d3417" />
            <rect x="3" y="37" width="28" height="7" rx="3" fill="#5f2410" />
            {i === value && <path d="M26 30c9 3 6 10 1 12" stroke={s.hex} strokeWidth="2.500" fill="none" strokeLinecap="round" />}
          </svg>
        </button>
      ))}
    </div>
  );
}
