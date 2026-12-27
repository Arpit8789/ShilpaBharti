"use client";
import { useState } from "react";
import { hello, waLink } from "@/lib/whatsapp";
import { useApp } from "./App";
import { WaIcon } from "./Bits";

export function StoryForm() {
  const { lang } = useApp();
  const hi = lang === "hi";
  const [n, setN] = useState("");
  const [p, setP] = useState("");
  const [q, setQ] = useState("");
  const [ok, setOk] = useState(false);
  const msg = [hello(lang), "", hi ? "मेरा अनुभव:" : "Here is my story:", `"${q.trim()}"`, "", `${n.trim()}${p.trim() ? ` (${p.trim()})` : ""}`, "", ok ? (hi ? "आप इसे मेरे नाम के साथ वेबसाइट पर लगा सकती हैं।" : "You may put this on the website with my name.") : hi ? "कृपया इसे वेबसाइट पर न लगाएँ।" : "Please keep this private, not on the website."].join("\n");
  return (
    <form onSubmit={(e) => { e.preventDefault(); window.open(waLink(msg), "_blank", "noopener"); }} className="max-w-[620px] space-y-6">
      <label className="field"><span>{hi ? "नाम" : "Name"}</span><input id="s-name" required value={n} onChange={(e) => setN(e.target.value)} autoComplete="name" /></label>
      <label className="field"><span>{hi ? "क्या बनवाया था?" : "What did she make for you?"}</span><input id="s-piece" value={p} onChange={(e) => setP(e.target.value)} /></label>
      <label className="field"><span>{hi ? "कैसा लगा?" : "How was it?"}</span><textarea id="s-quote" required rows={4} value={q} onChange={(e) => setQ(e.target.value)} /></label>
      <label className="flex min-h-11 items-center gap-3"><input id="s-ok" type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="h-6 w-6 accent-jamun" />{hi ? "इसे मेरे नाम के साथ वेबसाइट पर लगा सकते हैं" : "You may show this on the website with my name"}</label>
      <button className="btn"><WaIcon />{hi ? "WhatsApp पर भेजें" : "Send on WhatsApp"}</button>
    </form>
  );
}
