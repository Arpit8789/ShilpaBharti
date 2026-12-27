"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { testimonials } from "@/content/testimonials";
import { compose, line } from "@/lib/whatsapp";
import { site } from "@/config/site";
import { Input, Textarea } from "./Field";
import { sendEnquiry } from "./send";

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (testimonials.length < 2) return;
    const t = setInterval(() => setI((p) => (p + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, []);

  if (!testimonials.length) return <ShareStory />;
  const t = testimonials[i];
  return (
    <div>
      <div className="relative min-h-[280px]">
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.7 }}>
            <blockquote className="font-display text-3xl leading-snug md:text-5xl">“{t.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4 text-sm">
              <span className="h-px w-10 bg-sindoor" />
              <span className="font-semibold">{t.name}</span>
              {t.place && <span className="text-kohl/55">{t.place}</span>}
              <span className="font-hand text-thread">wore {t.piece}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {testimonials.length > 1 && (
        <div className="mt-10 flex gap-2">
          {testimonials.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Story ${k + 1}`} className={`h-1.5 rounded-full transition-all ${k === i ? "w-10 bg-sindoor" : "w-4 bg-kohl/25"}`} />)}
        </div>
      )}
      <div className="mt-16"><ShareStory compact /></div>
    </div>
  );
}

function ShareStory({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!f.name?.trim() || !f.words?.trim()) return;
    sendEnquiry("story", f, compose("A customer story", [line("Name", f.name), line("Piece", f.piece), "", line("In my words", f.words), "", "You may share this on the website: yes"]));
    setDone(true);
  }
  return (
    <div className={compact ? "" : "grid gap-12 md:grid-cols-[1fr_1.2fr]"}>
      {!compact && (
        <div>
          <p className="font-display text-3xl leading-snug md:text-4xl">This wall is kept for <em className="text-sindoor">real words</em> from real customers — nothing written for them.</p>
          <p className="mt-6 max-w-md text-kohl/70">If you've worn something {site.designer} made, tell her how it felt. With your permission, it will be stitched in here.</p>
        </div>
      )}
      {done ? (
        <p className="font-display text-3xl italic">Thank you — it means more than you know.</p>
      ) : (
        <form onSubmit={submit} className="grid gap-7 md:grid-cols-2">
          <Input name="name" label="Your name" required />
          <Input name="piece" label="What she made you" />
          <div className="md:col-span-2"><Textarea name="words" label="In your words" required rows={3} /></div>
          <button className="justify-self-start rounded-full border-[1.5px] border-kohl px-6 py-3 text-sm font-semibold transition hover:bg-kohl hover:text-khadi">Share my story →</button>
        </form>
      )}
    </div>
  );
}
