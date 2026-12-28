"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { fabrics, decode, depthY, encode, initialSpec, necks, sleeves, specLines, trims, yToDepth, type Neck, type Sleeve, type Spec } from "@/lib/blouse";
import { hello, waLink } from "@/lib/whatsapp";
import { href } from "@/lib/i18n";
import { useApp } from "./App";
import { WaIcon } from "./Bits";
import { BlouseArt } from "./BlouseArt";

function Load({ set }: { set: (s: Spec) => void }) {
  const q = useSearchParams().get("d");
  useEffect(() => {
    const s = decode(q);
    if (s) set(s);
  }, [q, set]);
  return null;
}

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export function BlouseStudio({ onChange, head = "h2" }: { onChange?: (s: Spec) => void; head?: "h1" | "h2" }) {
  const { lang, t } = useApp();
  const hi = lang === "hi";
  const [s, setS] = useState<Spec>(initialSpec);
  const [origin, setOrigin] = useState("");
  const [touched, setTouched] = useState(false);
  const art = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const H = head;
  useEffect(() => setOrigin(window.location.origin), []);
  useEffect(() => onChange?.(s), [s, onChange]);
  const up = (p: Partial<Spec>) => setS((o) => ({ ...o, ...p }));

  const toDepth = (y: number) => {
    const r = art.current!.getBoundingClientRect();
    up({ depth: yToDepth(((y - r.top) / r.height) * 500 + 40) });
  };
  const link = `${origin}${href(lang, "/custom")}?d=${encode(s)}`;
  const msg = [hello(lang), "", hi ? "मैंने वेबसाइट पर ये ब्लाउज़ डिज़ाइन किया है:" : "I designed this blouse on your website:", ...specLines(s, lang), "", hi ? "डिज़ाइन यहाँ देखिए:" : "See my design here:", link, "", hi ? "क्या आप इसे बना सकती हैं? क़ीमत और समय बता दीजिए।" : "Can you make it? Please tell me the price and how long it takes."].join("\n");

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <Suspense fallback={null}><Load set={setS} /></Suspense>
      <div className="lg:sticky lg:top-24">
        <H className="h-big lg:text-[clamp(2.4rem,min(4.4vw,9vh),4.6rem)]">{hi ? "अपनी पीठ ख़ुद डिज़ाइन करें" : "Design your own back"}</H>
        <p className="mt-3 max-w-[46ch] text-lg">{hi ? "बिंदु को पकड़कर गला गहरा या ऊँचा कीजिए। कपड़े शिल्पा के असली काम से हैं।" : "Drag the bead to deepen the neck. The patterned fabrics are photographed from Shilpa's real pieces."}</p>
        <div ref={art} className="relative mx-auto mt-4 lg:max-w-[max(460px,calc((100vh-290px)*1.52))]">
          <BlouseArt s={s} className="w-full" />
          <div
            role="slider"
            tabIndex={0}
            aria-label={hi ? "गले की गहराई" : "Neck depth"}
            aria-valuemin={4}
            aria-valuemax={10}
            aria-valuenow={s.depth}
            aria-valuetext={`${s.depth} ${hi ? "इंच" : "inches"}`}
            onKeyDown={(e) => { const k = { ArrowDown: 0.5, ArrowRight: 0.5, ArrowUp: -0.5, ArrowLeft: -0.5 }[e.key]; if (k) { e.preventDefault(); up({ depth: Math.max(4, Math.min(10, s.depth + k)) }); } }}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = true; setTouched(true); }}
            onPointerMove={(e) => drag.current && toDepth(e.clientY)}
            onPointerUp={() => { drag.current = false; }}
            onPointerCancel={() => { drag.current = false; }}
            className="absolute left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-ns-resize touch-none place-items-center rounded-full"
            style={{ top: `${((depthY(s) - 40) / 500) * 100}%` }}
          >
            <span className={`h-8 w-8 rounded-full border-4 border-jamun bg-[var(--thread)] shadow-lg ${touched ? "" : "animate-bounce"}`} />
            <span className="absolute left-14 whitespace-nowrap bg-jamun px-2.5 py-1 font-semibold text-mist">{s.depth}″</span>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <Pick label={hi ? "पीठ का आकार" : "Back shape"}>{(Object.keys(necks) as Neck[]).map((k) => <button key={k} className="chip" aria-pressed={s.neck === k} onClick={() => up({ neck: k })}>{t(necks[k])}</button>)}</Pick>
        <label className="block"><span className="font-semibold">{hi ? `चौड़ाई: ${s.width} इंच` : `Width: ${s.width} inches`}</span><input id="neck-width" type="range" min={4} max={8} step={0.5} value={s.width} onChange={(e) => up({ width: +e.target.value })} className="range" /></label>
        <Pick label={hi ? "आस्तीन" : "Sleeves"}>{(Object.keys(sleeves) as Sleeve[]).map((k) => <button key={k} className="chip" aria-pressed={s.sleeve === k} onClick={() => up({ sleeve: k })}>{t(sleeves[k])}</button>)}</Pick>
        <Pick label={`${hi ? "कपड़ा" : "Fabric"}: ${t(fabrics[s.fabric].name)}`}>
          {Object.entries(fabrics).map(([k, f]) => (
            <button key={k} aria-pressed={s.fabric === k} aria-label={t(f.name)} title={t(f.name)} onClick={() => up({ fabric: k })} className={`h-16 w-16 bg-cover transition-transform duration-300 ease-silk hover:-translate-y-1 hover:rotate-3 ${s.fabric === k ? "-translate-y-1 rotate-3 outline-4 outline-offset-2 outline-jamun" : ""}`} style={{ backgroundColor: f.col, backgroundImage: f.img ? `url(${f.img})` : undefined, clipPath: "polygon(0 6%,8% 0,16% 6%,24% 0,32% 6%,40% 0,48% 6%,56% 0,64% 6%,72% 0,80% 6%,88% 0,100% 6%,100% 100%,0 100%)" }} />
          ))}
        </Pick>
        <Pick label={hi ? "लेस और डोरी" : "Lace and dori"}>
          {Object.entries(trims).map(([k, x]) => <button key={k} className="chip inline-flex items-center gap-2" aria-pressed={s.trim === k} onClick={() => up({ trim: k })}><span className="h-5 w-5 rounded-full border border-current" style={{ background: x.col }} />{t(x.name)}</button>)}
          <button className="chip" aria-pressed={s.dori} onClick={() => up({ dori: !s.dori })}>{hi ? "डोरी" : "Tie-up dori"}</button>
          <button className="chip disabled:opacity-40" disabled={!s.dori} aria-pressed={s.latkan && s.dori} onClick={() => up({ latkan: !s.latkan })}>{hi ? "लटकन" : "Latkans"}</button>
        </Pick>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a href={waLink(msg)} target="_blank" rel="noopener" className="btn text-lg"><WaIcon />{hi ? "ये डिज़ाइन शिल्पा को भेजें" : "Send this design to Shilpa"}</a>
          <button className="link min-h-11" onClick={() => up({ neck: pick(Object.keys(necks) as Neck[]), sleeve: pick(Object.keys(sleeves) as Sleeve[]), fabric: pick(Object.keys(fabrics)), trim: pick(Object.keys(trims)), depth: 5 + Math.floor(Math.random() * 10) / 2, dori: Math.random() > 0.25, latkan: true })}>{hi ? "कुछ नया दिखाओ" : "Surprise me"}</button>
        </div>
      </div>
    </div>
  );
}

function Pick({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </fieldset>
  );
}
