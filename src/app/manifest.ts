import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Taanka by Shilpa", short_name: "Taanka", start_url: "/", display: "standalone", background_color: "#d3c3f1", theme_color: "#24081f", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
