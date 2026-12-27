import type { L } from "@/lib/i18n";

export const steps: { title: L; body: L; color: string; ink: "dark" | "light"; icon: string }[] = [
  { icon: "idea", color: "#ffb21f", ink: "dark", title: { en: "Show her the idea", hi: "उन्हें अपना ख़याल दिखाइए" }, body: { en: "A screenshot, a reel, a sketch, or just the feeling. Tell her the occasion and the date.", hi: "स्क्रीनशॉट, रील, स्केच, या बस एक एहसास। मौक़ा और तारीख़ बता दीजिए।" } },
  { icon: "fabric", color: "#12a5a8", ink: "dark", title: { en: "Choose the cloth", hi: "कपड़ा चुनिए" }, body: { en: "Bring your own fabric or an old saree, or decide together what will fall the way you want.", hi: "अपना कपड़ा या पुरानी साड़ी लाइए, या साथ बैठकर तय कीजिए कि कौन सा कपड़ा कैसा गिरेगा।" } },
  { icon: "tape", color: "#f7a8bd", ink: "dark", title: { en: "Take the measure", hi: "नाप लीजिए" }, body: { en: "Send your numbers, or a garment that already fits you well.", hi: "अपना नाप भेजिए, या कोई कपड़ा जो आप पर पहले से अच्छा बैठता हो।" } },
  { icon: "chalk", color: "#3a1a6b", ink: "light", title: { en: "Settle the design", hi: "डिज़ाइन पक्का कीजिए" }, body: { en: "Neck, back, sleeves, lace. Everything is agreed before any cloth is cut.", hi: "गला, पीठ, आस्तीन, लेस। कपड़ा कटने से पहले सब तय।" } },
  { icon: "scissors", color: "#ff6a3d", ink: "dark", title: { en: "She cuts and sews", hi: "वो काटती हैं, सिलती हैं" }, body: { en: "The same person who drew it with you cuts it and sits down at the machine.", hi: "जिसने आपके साथ डिज़ाइन सोचा, वही कपड़ा काटती है और मशीन पर बैठती है।" } },
  { icon: "latkan", color: "#0f5a48", ink: "light", title: { en: "Finish by hand", hi: "हाथ से सजावट" }, body: { en: "Piping, lace, hooks, dori and latkans go on last.", hi: "पाइपिंग, लेस, हुक, डोरी और लटकन सबसे आख़िर में।" } },
  { icon: "gift", color: "#c8e63c", ink: "dark", title: { en: "It is yours", hi: "अब ये आपका है" }, body: { en: "Pressed, folded and handed over. Pickup or delivery is agreed with you on WhatsApp.", hi: "प्रेस किया, तह लगाया, और आपके हाथ में। लेना है या मँगाना है, WhatsApp पर तय कर लीजिए।" } },
];
