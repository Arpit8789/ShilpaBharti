import { site } from "@/config/site";
import { designBySlug } from "@/content/designs";
import { href, type Lang } from "./i18n";

export type Topic = "price" | "fabric" | "measure" | "time" | "delivery";
export const topics: Record<Topic, { label: { en: string; hi: string }; line: { en: string; hi: string } }> = {
  price: { label: { en: "Price", hi: "क़ीमत" }, line: { en: "What would it cost?", hi: "इसकी क़ीमत क्या होगी?" } },
  time: { label: { en: "How long it takes", hi: "कितना समय" }, line: { en: "How long would it take to make?", hi: "बनने में कितना समय लगेगा?" } },
  fabric: { label: { en: "I have my own fabric", hi: "कपड़ा मेरा है" }, line: { en: "I have my own fabric. Can we use it?", hi: "मेरे पास अपना कपड़ा है। क्या उसी से बन सकता है?" } },
  measure: { label: { en: "Help with measurements", hi: "नाप में मदद" }, line: { en: "I need help with measurements.", hi: "मुझे नाप लेने में मदद चाहिए।" } },
  delivery: { label: { en: "Delivery to my city", hi: "मेरे शहर में डिलीवरी" }, line: { en: "Can it be delivered to my city?", hi: "क्या मेरे शहर में डिलीवरी हो सकती है?" } },
};

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const hello = (lang: Lang) => (lang === "hi" ? `नमस्ते ${site.designerHi} जी 🙏` : `Namaste ${site.designer} ji 🙏`);

export function bagMessage(lang: Lang, o: { slugs: string[]; topics: Topic[]; name?: string; date?: string; note?: string; origin: string }) {
  const hi = lang === "hi";
  const out = [hello(lang)];
  if (o.name?.trim()) out.push(hi ? `मेरा नाम ${o.name.trim()} है।` : `I'm ${o.name.trim()}.`);
  const items = o.slugs.map(designBySlug).filter((d) => !!d);
  if (items.length) {
    out.push("", hi ? "मुझे आपकी वेबसाइट पर ये पसंद आया:" : `I liked ${items.length > 1 ? "these" : "this"} on your website:`);
    for (const d of items) out.push(`🧵 *${d.name[lang]}*`, `${o.origin}${href(lang, `/portfolio/${d.slug}`)}`);
  } else {
    out.push("", hi ? "मुझे कुछ सिलवाना है।" : "I'd like to get something stitched.");
  }
  if (o.topics.length) out.push("", ...o.topics.map((t) => `• ${topics[t].line[lang]}`));
  if (o.date) out.push("", hi ? `कब तक चाहिए: ${o.date}` : `Needed by: ${o.date}`);
  if (o.note?.trim()) out.push("", o.note.trim());
  return out.join("\n");
}
