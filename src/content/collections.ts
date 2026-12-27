import type { L } from "@/lib/i18n";

export type CollectionSlug = "designer-blouses" | "designer-suits" | "salwar-suits" | "kurtis-kurtas" | "lehengas" | "festive-wedding" | "contemporary-ethnic" | "custom-designed" | "accents";
export type Collection = { slug: CollectionSlug; title: L; body: L; world: string; ink: "dark" | "light" };

export const collections: Collection[] = [
  { slug: "designer-blouses", world: "#0f5a48", ink: "light", title: { en: "Designer blouses", hi: "डिज़ाइनर ब्लाउज़" }, body: { en: "Arched backs, keyholes, latkans tied by hand, and saree borders turned into cuffs.", hi: "मेहराब वाली पीठ, कीहोल, हाथ से बने लटकन, और साड़ी के बॉर्डर से बनी आस्तीन।" } },
  { slug: "designer-suits", world: "#bfe0d6", ink: "dark", title: { en: "Designer suits", hi: "डिज़ाइनर सूट" }, body: { en: "Statement fabrics, cut calmly so the embroidery does the talking.", hi: "ख़ास कपड़ा, सादी कटाई, ताकि कढ़ाई ख़ुद बोले।" } },
  { slug: "salwar-suits", world: "#ffb21f", ink: "dark", title: { en: "Salwar suits", hi: "सलवार सूट" }, body: { en: "Kurta, salwar and dupatta planned together as one outfit.", hi: "कुर्ता, सलवार और दुपट्टा, तीनों एक साथ सोचे हुए।" } },
  { slug: "kurtis-kurtas", world: "#f7c4d4", ink: "dark", title: { en: "Kurtis and kurtas", hi: "कुर्ती और कुर्ता" }, body: { en: "Everyday pieces with a collar, a placket or a neckline worth noticing.", hi: "रोज़ पहनने की चीज़ें, जिनका गला या कॉलर नज़र रोक ले।" } },
  { slug: "lehengas", world: "#c8102e", ink: "light", title: { en: "Lehengas", hi: "लहंगा" }, body: { en: "Flare, fall and a choli matched to the skirt, made to order.", hi: "घेर, गिराव और मेल खाती चोली, आपके ऑर्डर पर।" } },
  { slug: "festive-wedding", world: "#3a1a6b", ink: "light", title: { en: "Festive and wedding", hi: "त्योहार और शादी" }, body: { en: "Brocade, lace, sequins and hand-painted cloth for the days that become photographs.", hi: "ब्रोकेड, लेस, सितारे और हाथ से रंगा कपड़ा, उन दिनों के लिए जो तस्वीर बन जाते हैं।" } },
  { slug: "contemporary-ethnic", world: "#ff6a3d", ink: "dark", title: { en: "Contemporary ethnic", hi: "नया अंदाज़" }, body: { en: "Prints and jacquards in fresher shapes: pleated sleeves, stand collars, piped edges.", hi: "प्रिंट और जैकार्ड, नए आकार में: प्लीट वाली आस्तीन, खड़ा कॉलर, पाइपिंग।" } },
  { slug: "custom-designed", world: "#c8e63c", ink: "dark", title: { en: "Custom-designed", hi: "आपका डिज़ाइन" }, body: { en: "Your sketch, screenshot or old saree, made into something new.", hi: "आपका स्केच, स्क्रीनशॉट या पुरानी साड़ी, एक नए रूप में।" } },
  { slug: "accents", world: "#12a5a8", ink: "dark", title: { en: "Latkans and accents", hi: "लटकन और सजावट" }, body: { en: "Small hanging things, sewn by hand, that finish an outfit.", hi: "हाथ से सिली छोटी लटकती चीज़ें, जो पहनावे को पूरा करती हैं।" } },
];

export const collectionBySlug = (s: string) => collections.find((c) => c.slug === s);
