import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#232c57", color: "#ece4d3", padding: 72, fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, textTransform: "uppercase", color: "#e0a526" }}>Atelier of {site.designer}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 180, lineHeight: 1, letterSpacing: -6 }}>
            Taa<span style={{ color: "#c8361e", fontStyle: "italic" }}>n</span>ka
          </div>
          <div style={{ display: "flex", marginTop: 18, height: 4, width: 640, backgroundImage: "repeating-linear-gradient(90deg,#c8361e 0 18px,transparent 18px 30px)" }} />
        </div>
        <div style={{ display: "flex", fontSize: 34 }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
