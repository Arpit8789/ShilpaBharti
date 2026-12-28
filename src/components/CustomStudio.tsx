"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { encode, specLines, type Spec } from "@/lib/blouse";
import { hello, waLink } from "@/lib/whatsapp";
import { href, type L } from "@/lib/i18n";
import { useApp } from "./App";
import { WaIcon } from "./Bits";
import { rich } from "./Jhola";
import { BlouseStudio } from "./BlouseStudio";

const kinds: L[] = [{ en: "Blouse", hi: "ब्लाउज़" }, { en: "Suit or salwar suit", hi: "सूट / सलवार सूट" }, { en: "Kurti or kurta", hi: "कुर्ती / कुर्ता" }, { en: "Lehenga", hi: "लहंगा" }, { en: "Saree work", hi: "साड़ी का काम" }, { en: "Something else", hi: "कुछ और" }];
const cloth: L[] = [{ en: "I have my own", hi: "मेरे पास है" }, { en: "Reuse an old saree", hi: "पुरानी साड़ी से" }, { en: "Help me choose", hi: "चुनने में मदद चाहिए" }];
const sizes: { k: string; l: L }[] = [
  { k: "bust", l: { en: "Bust", hi: "छाती" } }, { k: "waist", l: { en: "Waist", hi: "कमर" } }, { k: "hip", l: { en: "Hip", hi: "कूल्हे" } },
  { k: "shoulder", l: { en: "Shoulder", hi: "कंधा" } }, { k: "sleeve", l: { en: "Sleeve", hi: "आस्तीन" } }, { k: "length", l: { en: "Length", hi: "लंबाई" } },
];

export function CustomStudio() {
  const { lang, t } = useApp();
  const hi = lang === "hi";
  const [spec, setSpec] = useState<Spec | null>(null);
  const [kind, setKind] = useState(0);
  const [cl, setCl] = useState(0);
  const [f, setF] = useState({ name: "", occasion: "", date: "", notes: "" });
  const [m, setM] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [origin, setOrigin] = useState("");
  const [canShare, setCanShare] = useState(false);
  const onSpec = useCallback((s: Spec) => setSpec(s), []);
  useEffect(() => setOrigin(window.location.origin), []);
  const urls = useMemo(() => files.map((x) => URL.createObjectURL(x)), [files]);
  useEffect(() => () => urls.forEach(URL.revokeObjectURL), [urls]);
  useEffect(() => { setCanShare(files.length > 0 && !!navigator.canShare?.({ files })); }, [files]);

  const msg = useMemo(() => {
    const o = [hello(lang)];
    if (f.name.trim()) o.push(hi ? `मेरा नाम ${f.name.trim()} है।` : `I'm ${f.name.trim()}.`);
    o.push("", hi ? `मुझे बनवाना है: *${kinds[kind].hi}*` : `I'd like to get this made: *${kinds[kind].en}*`);
    if (f.occasion.trim()) o.push(`• ${hi ? "मौक़ा" : "Occasion"}: ${f.occasion.trim()}`);
    if (f.date) o.push(`• ${hi ? "कब तक" : "Needed by"}: ${f.date}`);
    o.push(`• ${hi ? "मेरा कपड़ा" : "Fabric"}: ${cloth[cl][lang]}`);
    if (kind === 0 && spec) o.push("", hi ? "मेरा डिज़ाइन:" : "My design:", ...specLines(spec, lang), `${origin}${href(lang, "/custom")}?d=${encode(spec)}`);
    const ms = sizes.filter((s) => m[s.k]?.trim());
    if (ms.length) o.push("", `${hi ? "नाप (इंच)" : "Measurements (inches)"}: ${ms.map((s) => `${s.l[lang]} ${m[s.k].trim()}`).join(", ")}`);
    if (f.notes.trim()) o.push("", f.notes.trim());
    if (files.length) o.push("", hi ? `मैं ${files.length} फ़ोटो भी भेज रही हूँ।` : `I'm also sending ${files.length} photo${files.length > 1 ? "s" : ""}.`);
    return o.join("\n");
  }, [lang, hi, f, kind, cl, spec, m, files, origin]);

  const share = async () => { try { await navigator.share({ files, text: msg }); } catch {} };

  return (
    <>
      <section className="bg-[#f7a8bd] pb-12 pt-24 gutter lg:pb-16 lg:pt-24"><BlouseStudio onChange={onSpec} head="h1" /></section>
      <section className="bg-neem py-20 text-mist gutter">
        <h2 className="h-big max-w-[16ch]">{hi ? "अब थोड़ा और बताइए" : "Now tell her a little more"}</h2>
        <p className="mt-3 max-w-[52ch] text-lg">{hi ? "जो पता हो वही भरिए। सब कुछ आपके WhatsApp संदेश में जाता है, इस वेबसाइट पर कुछ सेव नहीं होता।" : "Fill in only what you know. It all goes into your WhatsApp message, and nothing is saved on this website."}</p>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-9 [&_.chip[aria-pressed=true]]:border-[var(--thread)] [&_.chip[aria-pressed=true]]:bg-[var(--thread)] [&_.chip[aria-pressed=true]]:text-[var(--thread-ink)]">
            <fieldset><legend className="mb-2 font-semibold">{hi ? "क्या बनवाना है?" : "What should she make?"}</legend><div className="flex flex-wrap gap-2.5">{kinds.map((k, i) => <button key={i} className="chip" aria-pressed={kind === i} onClick={() => setKind(i)}>{t(k)}</button>)}</div></fieldset>
            <fieldset><legend className="mb-2 font-semibold">{hi ? "कपड़ा" : "Fabric"}</legend><div className="flex flex-wrap gap-2.5">{cloth.map((k, i) => <button key={i} className="chip" aria-pressed={cl === i} onClick={() => setCl(i)}>{t(k)}</button>)}</div></fieldset>
            <div className="grid gap-6 sm:grid-cols-3">
              <label className="field"><span>{hi ? "आपका नाम" : "Your name"}</span><input id="c-name" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
              <label className="field"><span>{hi ? "मौक़ा" : "Occasion"}</span><input id="c-occ" value={f.occasion} onChange={(e) => setF({ ...f, occasion: e.target.value })} /></label>
              <label className="field"><span>{hi ? "कब तक चाहिए" : "Needed by"}</span><input id="c-date" type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className="[color-scheme:dark]" /></label>
            </div>
            <fieldset>
              <legend className="mb-3 font-semibold">{hi ? "नाप, इंच में (ज़रूरी नहीं)" : "Measurements in inches (optional)"}</legend>
              <div className="grid grid-cols-3 gap-5 sm:grid-cols-6">{sizes.map((s) => <label key={s.k} className="field"><span>{t(s.l)}</span><input id={`c-${s.k}`} inputMode="decimal" maxLength={6} value={m[s.k] ?? ""} onChange={(e) => setM({ ...m, [s.k]: e.target.value })} /></label>)}</div>
            </fieldset>
            <label className="field"><span>{hi ? "आपका ख़याल, अपने शब्दों में" : "Your idea, in your words"}</span><textarea id="c-notes" rows={3} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></label>
            <div>
              <label className="btn btn-thread cursor-pointer focus-within:outline-3">{hi ? "प्रेरणा की फ़ोटो चुनें" : "Pick inspiration photos"}<input id="c-files" type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { setFiles([...files, ...Array.from(e.target.files ?? [])].slice(0, 5)); e.target.value = ""; }} /></label>
              {files.length > 0 && <ul className="mt-5 flex flex-wrap gap-4">{urls.map((u, i) => (
                <li key={u} className="relative rotate-[-2deg] bg-mist p-1.5 even:rotate-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={u} alt={files[i].name} className="h-28 w-24 object-cover" />
                  <button aria-label={hi ? "फ़ोटो हटाएँ" : "Remove photo"} onClick={() => setFiles(files.filter((_, k) => k !== i))} className="absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-full bg-jamun text-lg">×</button>
                </li>))}</ul>}
            </div>
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl rounded-tr-none bg-[#dcf8c6] px-5 py-4 text-[#10231a]"><p className="whitespace-pre-wrap break-words text-[16px] leading-snug">{rich(msg)}</p></div>
            <div className="mt-5 flex flex-wrap gap-3">
              {canShare && <button onClick={share} className="btn btn-thread">{hi ? "फ़ोटो के साथ भेजें" : "Share with photos"}</button>}
              <a href={waLink(msg)} target="_blank" rel="noopener" className="btn" style={{ ["--b" as string]: "#fff", ["--f" as string]: "#24081f" }}><WaIcon />{hi ? "WhatsApp पर भेजें" : "Send on WhatsApp"}</a>
            </div>
            {files.length > 0 && <p className="mt-4">{hi ? "WhatsApp का लिंक फ़ोटो नहीं ले जा सकता। चैट खुलने पर फ़ोटो ख़ुद जोड़ दीजिए, या फ़ोन पर 'फ़ोटो के साथ भेजें' दबाकर शिल्पा को चुनिए।" : "A WhatsApp link can't carry photos. Attach them once the chat opens, or on a phone use Share with photos and choose Shilpa."}</p>}
          </aside>
        </div>
      </section>
    </>
  );
}
