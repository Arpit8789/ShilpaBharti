"use client";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { designBySlug } from "@/content/designs";
import { bagMessage, topics, waLink, type Topic } from "@/lib/whatsapp";
import { useApp } from "./App";
import { JholaIcon, WaIcon } from "./Bits";

export const rich = (s: string) => s.split(/(\*[^*]+\*)/g).map((x, i) => (x.startsWith("*") && x.length > 2 ? <strong key={i}>{x.slice(1, -1)}</strong> : x));

export function Jhola() {
  const { lang, bag, toggle, clear, open, setOpen } = useApp();
  const hi = lang === "hi";
  const [tp, setTp] = useState<Topic[]>(["price", "time"]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [typing, setTyping] = useState(false);
  const [origin, setOrigin] = useState<string>(site.url);
  const path = usePathname();
  const home = ["/", "/hi", "/en"].includes(path);
  const [top, setTop] = useState(true);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setTop(y < 200));
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => setOrigin(window.location.origin), []);
  const msg = bagMessage(lang, { slugs: bag, topics: tp, name, date, note, origin });

  useEffect(() => {
    if (!open) return;
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 420);
    return () => clearTimeout(t);
  }, [open, msg]);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    box.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>("a,button,input,textarea")];
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    addEventListener("keydown", key);
    return () => {
      document.documentElement.style.overflow = "";
      removeEventListener("keydown", key);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open, setOpen]);

  return (
    <>
      <button id="jhola-button" onClick={() => setOpen(true)} aria-label={hi ? `झोला खोलें, ${bag.length} चीज़ें` : `Open your jhola, ${bag.length} pieces`} className="group fixed bottom-4 right-4 z-40 flex h-[58px] min-w-[58px] items-center justify-center gap-2 rounded-full bg-[#1f9d55] lg:gap-1.5 px-3.5 lg:h-16 lg:px-5 font-semibold text-white shadow-[0_12px_30px_-8px_rgba(36,8,31,.6)] transition-[transform,opacity,visibility] duration-300 hover:-translate-y-1 md:bottom-7 md:right-7">
        <WaIcon className="h-7 w-7" />
        <span className={`hidden overflow-hidden whitespace-nowrap transition-[max-width] duration-500 ease-silk group-hover:max-w-40 lg:block ${top && home ? "max-w-40" : "max-w-0"}`}>{hi ? "शिल्पा से बात" : "Ask Shilpa"}</span>
        {bag.length > 0 && <motion.span key={bag.length} initial={{ scale: 0 }} animate={{ scale: 1 }} className="grid h-8 min-w-8 place-items-center rounded-full bg-[var(--thread)] px-2 text-[var(--thread-ink)]">{bag.length}</motion.span>}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] bg-jamun/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              ref={box}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={hi ? "WhatsApp संदेश" : "WhatsApp message"}
              onClick={(e) => e.stopPropagation()}
              initial={{ x: "105%", rotate: 3 }}
              animate={{ x: 0, rotate: 0 }}
              exit={{ x: "105%", rotate: 3 }}
              transition={{ type: "spring", stiffness: 210, damping: 27 }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[520px] origin-bottom-right flex-col bg-mist outline-none"
            >
              <header className="flex items-center justify-between gap-4 bg-jamun px-5 py-4 text-mist">
                <div>
                  <h2 className="text-3xl">{hi ? "आपका झोला" : "Your jhola"}</h2>
                  <p className="text-mist/80">{hi ? "संदेश अपने आप बन रहा है" : "Your message is writing itself"}</p>
                </div>
                <button onClick={() => setOpen(false)} aria-label={hi ? "बंद करें" : "Close"} className="grid h-12 w-12 place-items-center rounded-full border-2 border-dashed border-current text-2xl leading-none transition-transform hover:rotate-90">×</button>
              </header>
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
                {bag.length ? (
                  <ul className="flex gap-3 overflow-x-auto pb-1">
                    {bag.map((s) => {
                      const d = designBySlug(s);
                      if (!d) return null;
                      return (
                        <li key={s} className="relative h-28 w-28 shrink-0" style={{ background: d.world }}>
                          <Image src={d.shots[0].src} alt={d.name[lang]} fill sizes="112px" className="object-contain p-2" />
                          <button onClick={() => toggle(s)} aria-label={hi ? `${d.name.hi} हटाएँ` : `Remove ${d.name.en}`} className="absolute right-0 top-0 grid h-9 w-9 place-items-center bg-jamun text-lg text-mist">×</button>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p>{hi ? "झोला अभी ख़ाली है। जो पसंद आए उसे इसमें डालिए, या सीधे पूछिए।" : "Nothing in here yet. Add pieces you like, or just ask her something."}</p>
                )}
                <fieldset>
                  <legend className="mb-2 font-semibold">{hi ? "क्या पूछना है?" : "What do you want to ask?"}</legend>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(topics) as Topic[]).map((k) => (
                      <button type="button" key={k} className="chip" aria-pressed={tp.includes(k)} onClick={() => setTp((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]))}>{topics[k].label[lang]}</button>
                    ))}
                  </div>
                </fieldset>
                <div className="grid grid-cols-2 gap-5">
                  <label className="field"><span>{hi ? "आपका नाम" : "Your name"}</span><input id="bag-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
                  <label className="field"><span>{hi ? "कब तक चाहिए" : "Needed by"}</span><input id="bag-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
                </div>
                <label className="field"><span>{hi ? "और कुछ?" : "Anything else?"}</span><textarea id="bag-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></label>
                <div className="bg-[#0f5a48] p-4" aria-live="polite">
                  <div className="relative ml-6 rounded-2xl rounded-tr-none bg-[#dcf8c6] px-4 py-3 text-[16px] leading-snug text-[#10231a] shadow">
                    <p className="whitespace-pre-wrap break-words">{rich(msg)}</p>
                    <p className="mt-1 h-5 text-right text-sm text-[#10231a]/65">{typing ? (hi ? "लिख रहा है…" : "writing…") : "✓✓"}</p>
                  </div>
                </div>
              </div>
              <footer className="flex items-center gap-3 border-t-2 border-dashed border-jamun/30 px-5 py-4">
                <a href={waLink(msg)} target="_blank" rel="noopener" className="btn flex-1" style={{ ["--b" as string]: "#1f9d55", ["--f" as string]: "#fff" }}><WaIcon />{hi ? "WhatsApp पर भेजें" : "Send on WhatsApp"}</a>
                {bag.length > 0 && <button onClick={clear} className="link px-2 py-3">{hi ? "ख़ाली करें" : "Empty"}</button>}
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function JholaTrigger({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { setOpen } = useApp();
  return <button onClick={() => setOpen(true)} className={`btn ${className}`}><JholaIcon className="h-5 w-5" />{children}</button>;
}
