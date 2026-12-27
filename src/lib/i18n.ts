import type { Metadata } from "next";
import { site } from "@/config/site";

export type Lang = "en" | "hi";
export type L = { en: string; hi: string };
export type LangParams = { params: Promise<{ lang: string }> };

export const langs: Lang[] = ["en", "hi"];
export const asLang = (s: string): Lang => (s === "hi" ? "hi" : "en");
export const href = (lang: Lang, path = "/") => (lang === "hi" ? `/hi${path === "/" ? "" : path}` : path);
export const swapLang = (pathname: string, to: Lang) => {
  const bare = pathname.replace(/^\/(hi|en)(?=\/|$)/, "") || "/";
  return href(to, bare);
};

export function pageMeta(lang: Lang, path: string, title: L, description: L, image?: string): Metadata {
  const url = `${site.url}${href(lang, path)}`;
  return {
    title: title[lang],
    description: description[lang],
    alternates: { canonical: url, languages: { "en-IN": `${site.url}${path}`, "hi-IN": `${site.url}${href("hi", path)}`, "x-default": `${site.url}${path}` } },
    openGraph: { title: title[lang], description: description[lang], url, siteName: site.name, type: "website", locale: lang === "hi" ? "hi_IN" : "en_IN", images: [image ?? "/og.jpg"] },
    twitter: { card: "summary_large_image", title: title[lang], description: description[lang], images: [image ?? "/og.jpg"] },
  };
}
