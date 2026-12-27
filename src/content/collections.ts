export type CollectionSlug =
  | "designer-blouses"
  | "designer-suits"
  | "salwar-suits"
  | "kurtis-kurtas"
  | "lehengas"
  | "festive-wedding"
  | "contemporary-ethnic"
  | "custom-designed"
  | "accents";

export type Collection = {
  slug: CollectionSlug;
  title: string;
  hindi: string;
  line: string;
  body: string;
  tone: "sindoor" | "indigo" | "mehendi" | "kohl" | "haldi";
};

export const collections: Collection[] = [
  {
    slug: "designer-blouses",
    title: "Designer Blouses",
    hindi: "चोली",
    line: "The quiet hero of every saree.",
    body: "Sculpted backs, latkans tied by hand, saree borders turned into cuffs. Each blouse is drafted to one body and finished with the patience a back-neck deserves.",
    tone: "sindoor",
  },
  {
    slug: "designer-suits",
    title: "Designer Suits",
    hindi: "सूट",
    line: "Embroidery that walks with you.",
    body: "Statement fabrics cut cleanly — collars set by hand, plackets aligned to the motif, borders placed where the eye lands.",
    tone: "kohl",
  },
  {
    slug: "salwar-suits",
    title: "Salwar Suits",
    hindi: "सलवार",
    line: "Everyday ease, festival finish.",
    body: "Kurta, salwar and dupatta balanced as one composition, with comfort built into the waistband and the drape.",
    tone: "mehendi",
  },
  {
    slug: "kurtis-kurtas",
    title: "Kurtis & Kurtas",
    hindi: "कुर्ती",
    line: "Lines you will reach for daily.",
    body: "Considered necklines, honest cottons and silks, lengths chosen for how you actually move through the day.",
    tone: "haldi",
  },
  {
    slug: "lehengas",
    title: "Lehengas",
    hindi: "लहँगा",
    line: "Volume, weight, and a perfect fall.",
    body: "Kalis cut for flare, cancan where you want it, a choli matched to the skirt down to the piping.",
    tone: "sindoor",
  },
  {
    slug: "festive-wedding",
    title: "Festive & Wedding",
    hindi: "उत्सव",
    line: "For the days that become photographs.",
    body: "Brocades, hand-painted textiles, gota and sequins — made for haldi mornings, puja evenings and wedding nights.",
    tone: "indigo",
  },
  {
    slug: "contemporary-ethnic",
    title: "Contemporary Ethnic",
    hindi: "नया",
    line: "Heritage, re-cut for now.",
    body: "Prints and jacquards in unexpected silhouettes — pleated sleeves, puffs, piped edges and modern proportions.",
    tone: "mehendi",
  },
  {
    slug: "custom-designed",
    title: "Custom-Designed",
    hindi: "आपका",
    line: "Your idea, her hands.",
    body: "Bring a sketch, a screenshot, a saree from your mother's trunk. It is designed with you from the first conversation.",
    tone: "kohl",
  },
  {
    slug: "accents",
    title: "Latkans & Accents",
    hindi: "लटकन",
    line: "The details people lean in for.",
    body: "Hand-made latkans, tie-up doris, lace frames and finishing touches — made to order to complete an outfit.",
    tone: "indigo",
  },
];

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);
