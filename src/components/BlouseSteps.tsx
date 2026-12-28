"use client";
import { useState } from "react";
import { closed, fabrics, neckPath, necks, sleeves, trims, type Neck, type Sleeve, type Spec } from "@/lib/blouse";
import type { L } from "@/lib/i18n";
import { useApp } from "./App";
import { WaIcon } from "./Bits";
import { ARM, BODY } from "./BlouseArt";
import { pinked } from "./BlouseStudio";

const steps: L[] = [{ en: "Back", hi: "पीठ" }, { en: "Sleeves", hi: "आस्तीन" }, { en: "Fabric", hi: "कपड़ा" }, { en: "Lace", hi: "लेस" }];

function Mini({ s, arms }: { s: Spec; arms?: boolean }) {
  const d = neckPath({ ...s, width: 6, depth: 7 });
  return (
    <svg viewBox={arms ? "20 60 760 450" : "190 60 420 450"} className="h-12 w-full" aria-hidden>
      {arms && [0, 1].map((k) => <path key={k} d={ARM[s.sleeve]} transform={k ? "matrix(-1 0 0 1 800 0)" : undefined} fill="currentColor" opacity=".55" />)}
      <path d={arms ? BODY : `${BODY}${closed(s.neck) ? d : `${d}V20H200V20Z`}`} fillRule="evenodd" fill="currentColor" />
    </svg>
  );
}

export function BlouseSteps({ s, up, link, shown }: { s: Spec; up: (p: Partial<Spec>) => void; link: string; shown: () => void }) {
  const { lang, t } = useApp();
  const hi = lang === "hi";
  const [step, setStep] = useState(0);
  const go = (i: number) => { setStep(i); shown(); };
  const set = (p: Partial<Spec>) => { up(p); shown(); };
  const last = step === steps.length - 1;
  const now = [`${t(necks[s.neck])}, ${s.width}″`, t(sleeves[s.sleeve]), t(fabrics[s.fabric].name), t(trims[s.trim].name)][step];
  const tile = (on: boolean) => `flex min-w-0 flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-center text-sm font-semibold leading-tight transition-[background,color,transform] active:scale-95 ${on ? "bg-jamun text-mist" : "bg-white/35"}`;

  return (
    <div className="mt-2">
      <div role="tablist" aria-label={hi ? "क्या बदलना है" : "What to change"} className="grid grid-cols-4 border-b-2 border-dashed border-jamun/40">
        {steps.map((x, i) => (
          <button key={i} id={`step-${i}`} role="tab" aria-selected={step === i} aria-controls="step-panel" onClick={() => go(i)} className={`-mb-[2px] min-h-11 border-b-4 font-semibold transition-colors ${step === i ? "border-jamun" : "border-transparent text-jamun/75"}`}>{t(x)}</button>
        ))}
      </div>
      <div id="step-panel" role="tabpanel" aria-labelledby={`step-${step}`} className="h-[172px] pt-2">
        <p className="mb-1.5 truncate font-semibold leading-tight" aria-live="polite">{now}</p>
        <div key={step} className="lang-fade">
          {step === 0 && (
            <>
              <div className="grid grid-cols-5 gap-1.5">{(Object.keys(necks) as Neck[]).map((k) => <button key={k} aria-label={t(necks[k])} aria-pressed={s.neck === k} onClick={() => set({ neck: k })} className={tile(s.neck === k)}><Mini s={{ ...s, neck: k }} /></button>)}</div>
              <label className="mt-3 flex items-center gap-3 font-semibold"><span className="shrink-0">{hi ? "चौड़ाई" : "Width"}</span><input id="step-width" type="range" min={4} max={8} step={0.5} value={s.width} onChange={(e) => up({ width: +e.target.value })} className="range" /></label>
            </>
          )}
          {step === 1 && <div className="grid grid-cols-4 gap-2">{(Object.keys(sleeves) as Sleeve[]).map((k) => <button key={k} aria-pressed={s.sleeve === k} onClick={() => set({ sleeve: k })} className={`${tile(s.sleeve === k)} py-4 text-base`}><Mini arms s={{ ...s, sleeve: k }} />{t(sleeves[k])}</button>)}</div>}
          {step === 2 && <div className="grid grid-cols-5 gap-2">{Object.entries(fabrics).map(([k, f]) => <button key={k} aria-label={t(f.name)} aria-pressed={s.fabric === k} onClick={() => set({ fabric: k })} className={`h-[62px] rounded-lg p-1 transition-colors ${s.fabric === k ? "bg-jamun" : ""}`}><span className="block h-full bg-cover" style={{ backgroundColor: f.col, backgroundImage: f.img ? `url(${f.img})` : undefined, clipPath: pinked }} /></button>)}</div>}
          {step === 3 && (
            <>
              <div className="grid grid-cols-4 gap-2">{Object.entries(trims).map(([k, x]) => <button key={k} aria-label={t(x.name)} aria-pressed={s.trim === k} onClick={() => set({ trim: k })} className={`${tile(s.trim === k)} h-[62px] justify-center`}><span className="h-8 w-8 rounded-full border-2 border-current" style={{ background: x.col }} /></button>)}</div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button className="chip" aria-pressed={s.dori} onClick={() => set({ dori: !s.dori })}>{hi ? "डोरी" : "Tie-up dori"}</button>
                <button className="chip disabled:opacity-40" disabled={!s.dori} aria-pressed={s.latkan && s.dori} onClick={() => set({ latkan: !s.latkan })}>{hi ? "लटकन" : "Latkans"}</button>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="mt-2 flex gap-2">
        {!last && <button onClick={() => go(step + 1)} className="btn btn-thread min-w-0 flex-1 !px-3">{hi ? `आगे: ${steps[step + 1].hi}` : `Next: ${steps[step + 1].en}`}</button>}
        <a href={link} target="_blank" rel="noopener" className={`btn !px-5 ${last ? "flex-1" : ""}`} style={{ ["--b" as string]: "#1f9d55", ["--f" as string]: "#fff" }}><WaIcon />{last ? (hi ? "ये डिज़ाइन शिल्पा को भेजें" : "Send this design to Shilpa") : hi ? "भेजें" : "Send"}</a>
      </div>
    </div>
  );
}
