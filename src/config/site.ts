export const site = {
  name: "Taanka",
  devanagari: "टाँका",
  tagline: "A one-woman atelier of hand-stitched Indian wear",
  designer: "Shilpa",
  description:
    "Taanka is the independent atelier of designer Shilpa — designer blouses, suits, kurtis, festive and custom outfits, each personally imagined, cut and hand-finished.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://taanka.studio",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  city: process.env.NEXT_PUBLIC_CITY ?? "",
  country: "India",
  instagram: { handle: "curatorshilpa", url: "https://www.instagram.com/curatorshilpa/" },
  hours: "Mon – Sat · 10:00 – 19:00 IST",
} as const;

export const nav = [
  { href: "/portfolio", label: "Portfolio", no: "01" },
  { href: "/collections", label: "Collections", no: "02" },
  { href: "/custom", label: "Custom Studio", no: "03" },
  { href: "/process", label: "The Process", no: "04" },
  { href: "/about", label: "The Designer", no: "05" },
  { href: "/stories", label: "Stories", no: "06" },
  { href: "/contact", label: "Contact", no: "07" },
] as const;
