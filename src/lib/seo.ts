import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} · ${site.name}`, description, url, siteName: site.name, type: "website", locale: "en_IN", ...(image ? { images: [{ url: image }] } : {}) },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description },
  };
}
