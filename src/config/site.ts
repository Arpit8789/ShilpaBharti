export const site = {
  name: "Taanka",
  nameHi: "टाँका",
  designer: "Shilpa",
  designerHi: "शिल्पा",
  fullName: "Shilpa Bharti",
  fullNameHi: "शिल्पा भारती",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")).replace(/\/$/, ""),
  whatsapp: "917643024859",
  whatsappPretty: "+91 76430 24859",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  city: process.env.NEXT_PUBLIC_CITY ?? "",
  instagram: { handle: "curatorshilpa", url: "https://www.instagram.com/curatorshilpa/" },
} as const;
