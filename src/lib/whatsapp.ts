import { site } from "@/config/site";

export function waLink(message: string) {
  const text = encodeURIComponent(message);
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${text}` : `https://wa.me/?text=${text}`;
}

const line = (label: string, value?: string | null) => (value && value.trim() ? `*${label}:* ${value.trim()}` : null);

export function compose(title: string, rows: (string | null)[], footer?: string) {
  return [`✂︎ *${site.name.toUpperCase()} — ${title}*`, "", ...rows.filter(Boolean), "", footer ?? `— sent from ${site.url.replace(/^https?:\/\//, "")}`]
    .filter((r) => r !== null)
    .join("\n");
}

export function designEnquiry(d: { name: string; slug: string }, extra?: { occasion?: string; date?: string }) {
  return compose("Design enquiry", [
    `Namaste ${site.designer} ji, I loved *${d.name}* and would like something like it.`,
    "",
    line("Design", `${d.name} · ${site.url}/portfolio/${d.slug}`),
    line("Occasion", extra?.occasion),
    line("Needed by", extra?.date),
    "",
    "Could you share timelines and pricing?",
  ]);
}

export function collectionEnquiry(title: string) {
  return compose("Collection enquiry", [
    `Namaste ${site.designer} ji, I'm interested in *${title}*.`,
    "Could you tell me what's possible, timelines and pricing?",
  ]);
}

export { line };
