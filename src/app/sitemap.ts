import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { designs } from "@/content/designs";
import { collections } from "@/content/collections";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/portfolio", "/collections", "/custom", "/process", "/about", "/stories", "/contact"].map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 }));
  return [
    ...pages,
    ...collections.map((c) => ({ url: `${site.url}/collections/${c.slug}`, lastModified: now, priority: 0.7 })),
    ...designs.map((d) => ({ url: `${site.url}/portfolio/${d.slug}`, lastModified: now, priority: 0.6, images: d.shots.map((s) => `${site.url}${s.src.src}`) })),
  ];
}
