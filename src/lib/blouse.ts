import type { L } from "./i18n";

export type Neck = "arch" | "round" | "sweet" | "square" | "drop";
export type Sleeve = "cap" | "elbow" | "full" | "puff";
export type Spec = { neck: Neck; depth: number; width: number; sleeve: Sleeve; fabric: string; trim: string; dori: boolean; latkan: boolean };

export const necks: Record<Neck, L> = { arch: { en: "Jharokha arch", hi: "झरोखा" }, drop: { en: "Keyhole drop", hi: "बूँद" }, round: { en: "Deep round", hi: "गहरा गोल" }, sweet: { en: "Pointed", hi: "नोकदार" }, square: { en: "Square", hi: "चौकोर" } };
export const sleeves: Record<Sleeve, L> = { cap: { en: "Short", hi: "छोटी" }, elbow: { en: "Elbow", hi: "कोहनी तक" }, full: { en: "Long", hi: "लंबी" }, puff: { en: "Puff", hi: "पफ़" } };
export const fabrics: Record<string, { name: L; img?: string; col: string }> = {
  chinar: { name: { en: "Chinar embroidery", hi: "चिनार कढ़ाई" }, img: "/fabric/chinar.webp", col: "#7a2140" },
  bagh: { name: { en: "Bagh print", hi: "बाग़ प्रिंट" }, img: "/fabric/bagh.webp", col: "#1c6a68" },
  mela: { name: { en: "Mela embroidery", hi: "मेला कढ़ाई" }, img: "/fabric/mela.webp", col: "#efe8dc" },
  jharokha: { name: { en: "Rani brocade", hi: "रानी ब्रोकेड" }, img: "/fabric/jharokha.webp", col: "#c4124f" },
  gulbagh: { name: { en: "Gulbagh floral", hi: "गुलबाग़ फूल" }, img: "/fabric/gulbagh.webp", col: "#efe3e6" },
  neelkanth: { name: { en: "Turquoise paisley", hi: "फ़िरोज़ी कैरी" }, img: "/fabric/neelkanth.webp", col: "#17a2bd" },
  red: { name: { en: "Plain red", hi: "सादा लाल" }, col: "#b3122a" },
  navy: { name: { en: "Plain navy", hi: "सादा नेवी" }, col: "#1c2450" },
  black: { name: { en: "Plain black", hi: "सादा काला" }, col: "#1b161c" },
};
export const trims: Record<string, { name: L; col: string }> = {
  gold: { name: { en: "Gold", hi: "सुनहरा" }, col: "#e9b44c" },
  silver: { name: { en: "Silver", hi: "चाँदी" }, col: "#dfe2ea" },
  red: { name: { en: "Red", hi: "लाल" }, col: "#e0263c" },
  parrot: { name: { en: "Parrot green", hi: "तोतिया" }, col: "#c8e63c" },
};
export const initialSpec: Spec = { neck: "arch", depth: 7, width: 6, sleeve: "elbow", fabric: "chinar", trim: "gold", dori: true, latkan: true };

export const encode = (s: Spec) => [s.neck, s.depth, s.width, s.sleeve, s.fabric, s.trim, s.dori ? 1 : 0, s.latkan ? 1 : 0].join(".");
export function decode(q: string | null): Spec | null {
  const a = q?.split(".");
  if (!a || a.length !== 8 || !(a[0] in necks) || !(a[3] in sleeves) || !(a[4] in fabrics) || !(a[5] in trims)) return null;
  const n = (v: string, lo: number, hi: number) => Math.max(lo, Math.min(hi, Number(v) || lo));
  return { neck: a[0] as Neck, depth: n(a[1], 4, 10), width: n(a[2], 4, 8), sleeve: a[3] as Sleeve, fabric: a[4], trim: a[5], dori: a[6] === "1", latkan: a[7] === "1" };
}

const TOP = 96;
export function neckPath(s: Spec) {
  const hw = s.width * 15.5;
  const L0 = 400 - hw;
  const R = 400 + hw;
  const b = TOP + s.depth * 32;
  const m = (TOP + b) / 2;
  switch (s.neck) {
    case "round": return `M${L0 - 8} ${TOP - 26}C${L0 - 4} ${m} ${L0 + 6} ${b} 400 ${b}S${R + 4} ${m} ${R + 8} ${TOP - 26}`;
    case "sweet": return `M${L0 - 8} ${TOP - 26}C${L0 - 8} ${m} ${L0 + 4} ${b - 62} ${L0 + 34} ${b - 44}S${386} ${b - 18} 400 ${b}C414 ${b - 18} ${R - 62} ${b - 26} ${R - 34} ${b - 44}S${R + 8} ${m} ${R + 8} ${TOP - 26}`;
    case "square": return `M${L0} ${TOP - 26}L${L0 + 6} ${b - 12}Q${L0 + 8} ${b} ${L0 + 20} ${b}H${R - 20}Q${R - 8} ${b} ${R - 6} ${b - 12}L${R} ${TOP - 26}`;
    case "arch": return `M400 ${TOP + 26}C${400 + hw * 0.3} ${TOP + 74} ${R} ${TOP + 82} ${R + 2} ${m + 34}L${R - 4} ${b}Q400 ${b + 14} ${L0 + 4} ${b}L${L0 - 2} ${m + 34}C${L0} ${TOP + 82} ${400 - hw * 0.3} ${TOP + 74} 400 ${TOP + 26}Z`;
    case "drop": return `M400 ${TOP + 20}C${400 + hw * 0.2} ${m} ${R} ${m + 10} ${R - 8} ${b - 42}C${R - 22} ${b + 10} ${L0 + 22} ${b + 10} ${L0 + 8} ${b - 42}C${L0} ${m + 10} ${400 - hw * 0.2} ${m} 400 ${TOP + 20}Z`;
  }
}
export const closed = (n: Neck) => n === "arch" || n === "drop";
export const depthY = (s: Spec) => TOP + s.depth * 32;
export const yToDepth = (y: number) => Math.max(4, Math.min(10, Math.round(((y - TOP) / 32) * 2) / 2));

export function specLines(s: Spec, lang: "en" | "hi") {
  const hi = lang === "hi";
  return [
    `• ${hi ? "पीठ का गला" : "Back neck"}: ${necks[s.neck][lang]}, ${s.depth}" ${hi ? "गहरा" : "deep"}, ${s.width}" ${hi ? "चौड़ा" : "wide"}`,
    `• ${hi ? "आस्तीन" : "Sleeves"}: ${sleeves[s.sleeve][lang]}`,
    `• ${hi ? "कपड़े का अंदाज़" : "Fabric look"}: ${fabrics[s.fabric].name[lang]}`,
    `• ${hi ? "लेस / पाइपिंग" : "Lace / piping"}: ${trims[s.trim].name[lang]}`,
    `• ${hi ? "डोरी" : "Dori"}: ${s.dori ? (hi ? "हाँ" : "yes") : hi ? "नहीं" : "no"}, ${hi ? "लटकन" : "latkans"}: ${s.dori && s.latkan ? (hi ? "हाँ" : "yes") : hi ? "नहीं" : "no"}`,
  ];
}
