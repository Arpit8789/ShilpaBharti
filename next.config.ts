import type { NextConfig } from "next";

const paths = ["portfolio", "portfolio/:slug", "collections", "collections/:slug", "custom", "process", "about", "stories", "contact"];

const nextConfig: NextConfig = {
  images: { qualities: [75, 82, 85], formats: ["image/avif", "image/webp"], deviceSizes: [420, 640, 828, 1080, 1440, 1920] },
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/en" }, ...paths.map((p) => ({ source: `/${p}`, destination: `/en/${p}` }))],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
