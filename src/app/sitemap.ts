import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { collections } from "@/content/collections";
import { designs } from "@/content/designs";
import { href, langs } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/portfolio", "/collections", "/custom", "/process", "/about", "/stories", "/contact", ...collections.map((c) => `/collections/${c.slug}`), ...designs.map((d) => `/portfolio/${d.slug}`)];
  return paths.flatMap((p) => langs.map((l) => ({ url: `${site.url}${href(l, p)}`, alternates: { languages: { "en-IN": `${site.url}${p}`, "hi-IN": `${site.url}${href("hi", p)}` } } })));
}
