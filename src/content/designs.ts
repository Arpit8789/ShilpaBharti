import type { StaticImageData } from "next/image";
import type { CollectionSlug } from "./collections";

import jharokhaBack from "@/assets/work/jharokha-back.jpg";
import chinarPanel from "@/assets/work/chinar-front-panel.jpg";
import chinarCollar from "@/assets/work/chinar-collar.jpg";
import chinarPlacket from "@/assets/work/chinar-placket.jpg";
import chinarSalwar from "@/assets/work/chinar-salwar.jpg";
import melaBlouse from "@/assets/work/mela-blouse.jpg";
import neelkanthSleeve from "@/assets/work/neelkanth-sleeve.jpg";
import arghyaPallu from "@/assets/work/arghya-pallu.jpg";
import arghyaBorder from "@/assets/work/arghya-border.jpg";
import arghyaVratin from "@/assets/work/arghya-vratin.jpg";
import arghyaDiya from "@/assets/work/arghya-diya.jpg";
import sindoorBlouse from "@/assets/work/sindoor-blouse.jpg";
import morFront from "@/assets/work/mor-mahal-front.jpg";
import morBack from "@/assets/work/mor-mahal-back.jpg";
import morLatkan from "@/assets/work/mor-mahal-latkan.jpg";
import morTassels from "@/assets/work/mor-mahal-tassels.jpg";
import baghBlouse from "@/assets/work/bagh-blouse.jpg";
import katthaBlouse from "@/assets/work/kattha-blouse.jpg";
import samandarSleeve from "@/assets/work/samandar-sleeve.jpg";
import samandarFront from "@/assets/work/samandar-front.jpg";
import samandarCut from "@/assets/work/samandar-cut.jpg";
import samandarFabric from "@/assets/work/samandar-fabric.jpg";
import doriBack from "@/assets/work/dori-back.jpg";
import doriDetail from "@/assets/work/dori-detail.jpg";
import latkanHanging from "@/assets/work/latkan-hanging.jpg";

export type Shot = { src: StaticImageData; alt: string };

export type Design = {
  slug: string;
  name: string;
  meaning: string;
  categories: CollectionSlug[];
  summary: string;
  story: string;
  details: string[];
  palette: string[];
  shots: Shot[];
  featured?: boolean;
};

export const designs: Design[] = [
  {
    slug: "mor-mahal",
    name: "Mor Mahal",
    meaning: "the peacock palace",
    categories: ["designer-blouses", "festive-wedding"],
    summary: "Midnight-navy blouse with peacocks under palace arches, finished with hand-made latkans at the back.",
    story:
      "The front is a full scene — peacocks facing each other beneath pillared arches, worked in ivory thread and sequins. The back stays calm and plain so the tie-up doris and the little embroidered latkans can be the surprise.",
    details: ["Embroidered front panel", "Plain back with tie-up dori", "Hand-made embroidered latkans", "Ivory piping on neckline"],
    palette: ["#1d2540", "#d8d2c4", "#b98a4a"],
    shots: [
      { src: morFront, alt: "Navy blouse front embroidered with peacocks and palace arches in ivory thread and sequins" },
      { src: morBack, alt: "Back of the navy blouse with a deep neck, tie-up dori and latkans" },
      { src: morLatkan, alt: "Close-up of fabric latkans with gota trim and sequin motif" },
      { src: morTassels, alt: "Pair of hand-made embroidered latkans laid flat before attaching" },
    ],
    featured: true,
  },
  {
    slug: "jharokha",
    name: "Jharokha",
    meaning: "the arched window",
    categories: ["designer-blouses", "festive-wedding"],
    summary: "Rani-pink brocade blouse with a temple-arch back window framed in gota lace.",
    story:
      "The back opens like a jharokha — a pointed arch outlined with a fine gold lace. The yoke stays in plain silk with scattered butis so the brocade sleeves and lower band can glow.",
    details: ["Arched open back framed with gota lace", "Brocade full sleeves", "Brocade lower band", "Gold piping at hem"],
    palette: ["#c21d5c", "#d6b26a", "#7a0f37"],
    shots: [{ src: jharokhaBack, alt: "Pink brocade blouse with an arched window back framed in gold lace" }],
    featured: true,
  },
  {
    slug: "chinar",
    name: "Chinar",
    meaning: "after the Kashmiri plane tree",
    categories: ["designer-suits", "salwar-suits", "kurtis-kurtas"],
    summary: "Wine kurta covered in Kashmiri-style floral thread embroidery, with a mandarin collar and matching salwar.",
    story:
      "A fabric this busy needs a calm cut. The mandarin collar and narrow button placket are kept in plain wine so the vines and roses can run uninterrupted, ending in a wide zari border at the hem.",
    details: ["Mandarin collar", "Button placket aligned to motif", "Zari border at hem", "Matching salwar with elastic waist"],
    palette: ["#5e0f24", "#e2623e", "#e55a8c", "#2b6f86"],
    shots: [
      { src: chinarPanel, alt: "Front panel of a wine kurta densely embroidered with roses and vines, zari border at hem" },
      { src: chinarCollar, alt: "Folded kurta showing mandarin collar and button placket over floral embroidery" },
      { src: chinarPlacket, alt: "Kurta neckline with buttons down the placket" },
      { src: chinarSalwar, alt: "Matching wine salwar with elastic waistband" },
    ],
    featured: true,
  },
  {
    slug: "arghya",
    name: "Arghya",
    meaning: "the offering to the sun",
    categories: ["festive-wedding", "custom-designed"],
    summary: "Turmeric-yellow hand-painted saree telling the story of an offering at the river at sunrise.",
    story:
      "A sun with a tilak watches over women and men carrying baskets of fruit to the water. Lotus and diya borders run beneath, and the pallu ends in hand-tied tassels. Every figure is painted, not printed.",
    details: ["Hand-painted pallu scene", "Lotus and diya borders", "Hand-tied tassels", "Painted diya motifs on the body"],
    palette: ["#e8b21e", "#b8361f", "#8f1f6e", "#3aa3c8"],
    shots: [
      { src: arghyaPallu, alt: "Yellow saree pallu hand-painted with a sun and devotees carrying offerings" },
      { src: arghyaVratin, alt: "Painted woman in a magenta dupatta holding a basket of fruit" },
      { src: arghyaBorder, alt: "Outlined lotus and diya border along the saree edge" },
      { src: arghyaDiya, alt: "Close-up of a hand-painted diya on yellow-green fabric" },
    ],
    featured: true,
  },
  {
    slug: "samandar",
    name: "Samandar",
    meaning: "the sea",
    categories: ["designer-blouses", "contemporary-ethnic", "festive-wedding"],
    summary: "Sea-teal satin blouse with pleated sleeves and cuffs cut from the saree's mirror border.",
    story:
      "The saree's own border — mirrors, zari and scallops — became the cuffs. Above them, the sleeve is folded into soft pleats that fan out from the shoulder. A narrow silver piping traces the sweetheart neckline.",
    details: ["Pleated sleeves", "Cuffs cut from the saree border", "Silver piping at neckline", "Button at the cuff"],
    palette: ["#0f8a8c", "#c9d4d1", "#0a5a63"],
    shots: [
      { src: samandarSleeve, alt: "Teal satin sleeve with pleats and a mirror-work zari border cuff" },
      { src: samandarFront, alt: "Front of a teal blouse with sweetheart neck and silver piping" },
      { src: samandarCut, alt: "Cut blouse pieces laid out on the remaining saree fabric" },
      { src: samandarFabric, alt: "Teal saree with paisley zari and mirror border, folded" },
    ],
    featured: true,
  },
  {
    slug: "dori",
    name: "Dori",
    meaning: "the cord",
    categories: ["designer-blouses", "festive-wedding"],
    summary: "Dusty-rose silk blouse with a keyhole back, gold lace frame and criss-cross gold cords ending in brocade latkans.",
    story:
      "Gold cords lace across an open keyhole and fall into little brocade cones. The same gold lace that frames the opening runs along the hem, tying the whole back together.",
    details: ["Keyhole back with lace frame", "Criss-cross gold dori", "Brocade latkans", "Lace-trimmed hem"],
    palette: ["#c45a6a", "#d4b16a", "#8a2d3c"],
    shots: [
      { src: doriBack, alt: "Rose blouse back with keyhole opening, gold lace edge and gold cord" },
      { src: doriDetail, alt: "Close-up of gold cords and brocade latkans at the keyhole" },
    ],
  },
  {
    slug: "mela",
    name: "Mela",
    meaning: "the fair",
    categories: ["designer-blouses", "contemporary-ethnic"],
    summary: "Ivory blouse alive with multicolour paisleys, sequins and thread work — like a fair in full swing.",
    story:
      "With this much colour, the panels have to meet cleanly. The princess seams are placed so the paisleys flow across the body instead of being chopped at the joins.",
    details: ["Multicolour embroidered fabric", "Sequin highlights", "Princess-line panels", "Pattern matched at seams"],
    palette: ["#efeee6", "#e8742a", "#1fa37a", "#b03b8a"],
    shots: [{ src: melaBlouse, alt: "Ivory blouse with multicolour paisley and floral embroidery and sequins" }],
  },
  {
    slug: "neelkanth",
    name: "Neelkanth",
    meaning: "the blue-throated one",
    categories: ["designer-blouses", "contemporary-ethnic"],
    summary: "Turquoise paisley jacquard sleeve finished with a pearl button and a silver-edged slit.",
    story:
      "A jacquard this shiny shows every wobble, so the sleeve is cut on a careful grain and closed with a single pearl button at the wrist.",
    details: ["Paisley jacquard", "Pearl button cuff", "Silver-edged slit"],
    palette: ["#1fa6c4", "#c8d6d8", "#0c5d78"],
    shots: [{ src: neelkanthSleeve, alt: "Turquoise paisley jacquard sleeve with a pearl button" }],
  },
  {
    slug: "sindoor",
    name: "Sindoor",
    meaning: "the vermilion",
    categories: ["designer-blouses", "festive-wedding"],
    summary: "Vermilion silk blouse with woven-border elbow cuffs and a gold-piped round neck.",
    story: "A classic, done precisely — the border is set straight on both cuffs and a thin gold piping finishes the neck.",
    details: ["Woven border cuffs", "Gold piping at neck", "Elbow-length sleeves"],
    palette: ["#a8121b", "#d4a54a", "#6d0b12"],
    shots: [{ src: sindoorBlouse, alt: "Vermilion silk blouse with patterned border at the cuffs" }],
  },
  {
    slug: "bagh",
    name: "Bagh",
    meaning: "the garden",
    categories: ["designer-blouses", "contemporary-ethnic"],
    summary: "Teal floral-paisley print blouse with a contrast rust piping on a wide boat neck.",
    story: "An everyday print given a sharper edge — a wide neckline traced in rust piping and darts placed for a clean fit.",
    details: ["Printed teal fabric", "Rust contrast piping", "Wide neckline"],
    palette: ["#0f7a6c", "#c2552e", "#e7c49a"],
    shots: [{ src: baghBlouse, alt: "Teal floral and paisley print blouse with rust piping at the neck" }],
  },
  {
    slug: "kattha",
    name: "Kattha",
    meaning: "the catechu brown",
    categories: ["designer-blouses", "kurtis-kurtas"],
    summary: "Kattha-brown cotton blouse with woven border cuffs for long, easy days.",
    story: "Cotton that breathes, sleeves long enough for an office day, and a border at the wrist for just enough ceremony.",
    details: ["Cotton", "Full sleeves", "Woven border cuffs"],
    palette: ["#5b1a26", "#c4b49a"],
    shots: [{ src: katthaBlouse, alt: "Brown-maroon cotton blouse with long sleeves and woven border cuffs" }],
  },
  {
    slug: "latkan",
    name: "Latkan",
    meaning: "the hanging tassel",
    categories: ["accents"],
    summary: "Velvet latkans with silver lace and embroidered cones — made to order for blouses, lehengas and potlis.",
    story: "Small pieces that take the longest. Velvet pillows edged in lace, gold cords, and gathered embroidered cones that sway as you walk.",
    details: ["Velvet", "Silver lace edging", "Embroidered cones", "Gold cord"],
    palette: ["#6e0d1c", "#c9c9c9", "#b88a3a"],
    shots: [{ src: latkanHanging, alt: "Maroon velvet latkans with silver lace and embroidered cones hanging on a wall" }],
  },
];

export const designBySlug = (slug: string) => designs.find((d) => d.slug === slug);
export const designsIn = (slug: CollectionSlug) => designs.filter((d) => d.categories.includes(slug));
export const featured = designs.filter((d) => d.featured);
