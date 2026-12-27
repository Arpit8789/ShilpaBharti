"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Chips, Input, Textarea } from "./Field";
import { compose, line } from "@/lib/whatsapp";
import { site } from "@/config/site";
import { sendEnquiry, phoneOk } from "./send";
import { WaIcon } from "./WhatsApp";

const garments = ["Designer blouse", "Lehenga & choli", "Salwar suit", "Designer suit", "Kurti / kurta", "Saree work", "Co-ord / contemporary", "Latkans & accents", "Something else"];
const occasions = ["Wedding", "Haldi / Mehendi", "Festival / puja", "Party", "Office", "Everyday"];
const fabrics = ["Banarasi / brocade", "Silk", "Cotton", "Georgette / chiffon", "Velvet", "Embroidered", "Printed", "Hand-painted", "Not sure — guide me"];
const budgets = ["Under ₹1,500", "₹1,500 – 3,000", "₹3,000 – 6,000", "₹6,000 +", "Discuss with me"];
const measureModes = ["I'll enter my measurements", "Measure me in person", "Guide me on a video call", "I'll send a garment that fits"];
const measures = [
  ["bust", "Bust / chest"], ["underbust", "Under-bust"], ["waist", "Waist"], ["hip", "Hip"],
  ["shoulder", "Shoulder"], ["armhole", "Armhole"], ["sleeveLen", "Sleeve length"], ["sleeveRound", "Sleeve round"],
  ["blouseLen", "Blouse length"], ["frontNeck", "Front neck depth"], ["backNeck", "Back neck depth"], ["kurtaLen", "Kurta / lehenga length"],
] as const;

type State = {
  garment: string[]; occasion: string[]; date: string; idea: string;
  links: string; fabricOwn: string[]; fabric: string[]; colours: string; budget: string[];
  mode: string[]; unit: "in" | "cm"; m: Record<string, string>;
  name: string; phone: string; city: string;
};

const initial: State = { garment: [], occasion: [], date: "", idea: "", links: "", fabricOwn: [], fabric: [], colours: "", budget: [], mode: [], unit: "in", m: {}, name: "", phone: "", city: "" };
const steps = ["The idea", "Inspiration", "Fabric", "Measurements", "Send"];
const KEY = "taanka-custom-draft";

export function CustomStudio() {
  const [s, setS] = useState<State>(initial);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [files, setFiles] = useState<{ name: string; url: string }[]>([]);
  const [err, setErr] = useState<string>("");
  const [sent, setSent] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { const d = localStorage.getItem(KEY); if (d) setS({ ...initial, ...JSON.parse(d) }); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }, [s]);
  useEffect(() => () => files.forEach((f) => URL.revokeObjectURL(f.url)), [files]);

  const set = <K extends keyof State>(k: K, v: State[K]) => setS((p) => ({ ...p, [k]: v }));

  function validate(i: number) {
    if (i === 0 && !s.garment.length) return "Pick what you'd like made";
    if (i === 0 && !s.idea.trim()) return "Describe your idea — even a sentence helps";
    if (i === 3 && !s.mode.length) return "Choose how we'll get your measurements";
    if (i === 4 && !s.name.trim()) return "Your name, please";
    if (i === 4 && !phoneOk(s.phone)) return "A valid WhatsApp number so she can reply";
    return "";
  }

  function go(n: number) {
    if (n > step) { const e = validate(step); setErr(e); if (e) return; }
    setErr("");
    setDir(n > step ? 1 : -1);
    setStep(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function addFiles(list: FileList | null) {
    if (!list) return;
    const next = Array.from(list).filter((f) => f.type.startsWith("image/")).slice(0, 8 - files.length).map((f) => ({ name: f.name, url: URL.createObjectURL(f) }));
    setFiles((p) => [...p, ...next]);
  }

  function send() {
    const e = validate(4); setErr(e); if (e) return;
    const ms = measures.filter(([k]) => s.m[k]).map(([k, l]) => `  • ${l}: ${s.m[k]} ${s.unit}`);
    const msg = compose("Custom design request", [
      `Namaste ${site.designer} ji, I'd like something made just for me.`,
      "",
      line("Name", s.name), line("Phone", s.phone), line("City", s.city),
      "",
      line("Outfit", s.garment.join(", ")), line("Occasion", s.occasion.join(", ")), line("Needed by", s.date),
      line("The idea", s.idea),
      "",
      line("Inspiration links", s.links),
      files.length ? `*Inspiration images:* ${files.length} — attaching them in this chat` : null,
      "",
      line("Fabric", s.fabricOwn.join("")), line("Fabric type", s.fabric.join(", ")), line("Colours", s.colours), line("Budget", s.budget.join("")),
      "",
      line("Measurements", s.mode.join("")),
      ...(ms.length ? ms : []),
    ]);
    setSent(sendEnquiry("custom", { ...s, images: files.map((f) => f.name) }, msg));
  }

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-2xl py-16 text-center">
        <p className="font-hand text-2xl text-sindoor">it's on her table now</p>
        <h3 className="display-lg mt-3">Your brief is ready in WhatsApp.</h3>
        <p className="mx-auto mt-6 max-w-lg text-kohl/70">Press send — then {files.length ? `attach the ${files.length} inspiration image${files.length > 1 ? "s" : ""} you picked` : "share any photos or screenshots"} in the same chat. {site.designer} will reply to talk it through.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={sent} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-mehendi px-6 py-3 text-sm font-semibold text-khadi"><WaIcon /> Open WhatsApp again</a>
          <button onClick={() => { setSent(null); setStep(0); setS(initial); setFiles([]); localStorage.removeItem(KEY); }} className="rounded-full border border-dashed border-kohl/40 px-6 py-3 text-sm font-semibold">Start a new design</button>
        </div>
      </motion.div>
    );
  }

  return (
    <div ref={top} className="scroll-mt-24">
      <ol className="relative mb-12 grid grid-cols-5" aria-label="Steps">
        <div aria-hidden className="absolute left-[14px] right-[calc(20%-14px)] top-[11px] h-[6px] bg-haldi/40" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgb(23 21 28/.4) 0 1px, transparent 1px 8px)" }}>
          <motion.div className="h-full bg-haldi" animate={{ width: `${(step / (steps.length - 1)) * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
        </div>
        {steps.map((t, i) => (
          <li key={t} className="relative flex flex-col items-start">
            <button type="button" onClick={() => (i < step ? go(i) : undefined)} aria-current={i === step ? "step" : undefined} className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[0.7rem] font-bold transition ${i <= step ? "border-kohl bg-kohl text-khadi" : "border-kohl/30 bg-khadi"}`}>
              {i + 1}
            </button>
            <span className={`mt-2 hidden text-xs font-semibold uppercase tracking-widest sm:block ${i === step ? "text-sindoor" : "text-kohl/50"}`}>{t}</span>
          </li>
        ))}
      </ol>

      <div className="relative min-h-[420px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={step} custom={dir} initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -60 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="grid gap-10">
            {step === 0 && (
              <>
                <Chips legend="What should she make?" options={garments} value={s.garment} onChange={(v) => set("garment", v)} multi />
                <Chips legend="For which occasion?" options={occasions} value={s.occasion} onChange={(v) => set("occasion", v)} multi />
                <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
                  <Input name="date" label="Needed by" type="date" value={s.date} onChange={(e) => set("date", e.target.value)} hint="give 2–3 weeks if you can" />
                  <Textarea name="idea" label="Describe your idea" value={s.idea} onChange={(e) => set("idea", e.target.value)} hint="neckline, back, sleeves, a mood, a memory…" />
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-kohl/55">Inspiration images</p>
                  <label className="flex cursor-pointer flex-col items-center justify-center gap-2 border-[1.5px] border-dashed border-kohl/40 bg-paper/60 px-6 py-12 text-center transition hover:border-sindoor hover:bg-paper" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
                    <span className="font-display text-2xl italic">Drop screenshots, sketches, fabric photos</span>
                    <span className="text-sm text-kohl/60">or tap to choose · up to 8 images</span>
                    <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => addFiles(e.target.files)} />
                  </label>
                  <p className="mt-2 font-hand text-thread">images stay on your phone — you'll attach them in WhatsApp at the end</p>
                  {!!files.length && (
                    <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                      {files.map((f, i) => (
                        <motion.li key={f.url} initial={{ opacity: 0, scale: 0.8, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 2 : -2 }} className="relative aspect-square border-4 border-paper bg-paper shadow-md">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={f.url} alt={f.name} className="h-full w-full object-cover" />
                          <button type="button" onClick={() => setFiles((p) => p.filter((x) => x.url !== f.url))} aria-label={`Remove ${f.name}`} className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-kohl text-xs text-khadi">×</button>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>
                <Textarea name="links" label="Links (Instagram, Pinterest, YouTube)" value={s.links} onChange={(e) => set("links", e.target.value)} rows={3} />
              </>
            )}
            {step === 2 && (
              <>
                <Chips legend="Fabric" options={["I have my own fabric / saree", "Help me choose fabric"]} value={s.fabricOwn} onChange={(v) => set("fabricOwn", v)} />
                <Chips legend="Fabric you're drawn to" options={fabrics} value={s.fabric} onChange={(v) => set("fabric", v)} multi />
                <Input name="colours" label="Colours you love (or avoid)" value={s.colours} onChange={(e) => set("colours", e.target.value)} />
                <Chips legend="Stitching budget" options={budgets} value={s.budget} onChange={(v) => set("budget", v)} />
              </>
            )}
            {step === 3 && (
              <>
                <Chips legend="How shall we measure you?" options={measureModes} value={s.mode} onChange={(v) => set("mode", v)} />
                {s.mode[0] === measureModes[0] && (
                  <div className="pattern-paper border border-dashed border-indigo/30 p-5 md:p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <p className="font-hand text-lg text-indigo">measure snug, not tight — over the garment you'll wear inside</p>
                      <div className="flex rounded-full border border-kohl/30 p-1 text-xs font-bold" role="radiogroup" aria-label="Unit">
                        {(["in", "cm"] as const).map((u) => <button type="button" role="radio" aria-checked={s.unit === u} key={u} onClick={() => set("unit", u)} className={`rounded-full px-3 py-1 ${s.unit === u ? "bg-kohl text-khadi" : ""}`}>{u}</button>)}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
                      {measures.map(([k, l]) => (
                        <Input key={k} name={k} label={l} inputMode="decimal" value={s.m[k] ?? ""} onChange={(e) => set("m", { ...s.m, [k]: e.target.value.replace(/[^\d.]/g, "") })} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
            {step === 4 && (
              <>
                <div className="grid gap-8 md:grid-cols-3">
                  <Input name="name" label="Your name" autoComplete="name" value={s.name} onChange={(e) => set("name", e.target.value)} />
                  <Input name="phone" label="WhatsApp number" type="tel" autoComplete="tel" value={s.phone} onChange={(e) => set("phone", e.target.value)} />
                  <Input name="city" label="City" autoComplete="address-level2" value={s.city} onChange={(e) => set("city", e.target.value)} />
                </div>
                <div className="relative bg-paper p-6 shadow-[0_20px_50px_-30px_rgb(23_21_28/.5)] md:p-10">
                  <span className="absolute -top-3 left-8 rotate-[-2deg] bg-haldi px-3 py-1 font-hand text-sm">your brief</span>
                  <dl className="grid gap-4 text-sm md:grid-cols-2">
                    {[
                      ["Outfit", s.garment.join(", ")], ["Occasion", s.occasion.join(", ")], ["Needed by", s.date], ["Idea", s.idea],
                      ["Inspiration", `${files.length} image(s)${s.links ? " + links" : ""}`], ["Fabric", [...s.fabricOwn, ...s.fabric].join(", ")],
                      ["Budget", s.budget.join("")], ["Measurements", s.mode.join("")],
                    ].map(([k, v]) => (
                      <div key={k} className="border-b border-dashed border-kohl/20 pb-2">
                        <dt className="eyebrow text-kohl/45">{k}</dt>
                        <dd className="mt-1 whitespace-pre-line">{v || <span className="text-kohl/35">—</span>}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <p role="alert" className="mt-6 min-h-6 text-sm font-semibold text-sindoor">{err}</p>
      <div className="mt-4 flex items-center justify-between border-t border-dashed border-kohl/25 pt-6">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="text-sm font-semibold disabled:opacity-0">← Back</button>
        {step < steps.length - 1 ? (
          <button type="button" onClick={() => go(step + 1)} className="group inline-flex items-center gap-3 rounded-full bg-kohl px-7 py-4 text-sm font-semibold text-khadi transition hover:bg-sindoor">
            Next: {steps[step + 1]} <span className="transition group-hover:translate-x-1">→</span>
          </button>
        ) : (
          <button type="button" onClick={send} className="inline-flex items-center gap-3 rounded-full bg-sindoor px-7 py-4 text-sm font-semibold text-paper transition hover:bg-kohl">
            <WaIcon /> Send brief on WhatsApp
          </button>
        )}
      </div>
    </div>
  );
}
