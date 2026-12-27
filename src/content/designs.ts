import type { StaticImageData } from "next/image";
import type { L } from "@/lib/i18n";
import type { CollectionSlug } from "./collections";
import mor from "@/assets/cut/mor.webp";
import morBack from "@/assets/cut/mor-back.webp";
import morTassels from "@/assets/cut/mor-tassels.webp";
import jharokha from "@/assets/cut/jharokha.webp";
import chinar from "@/assets/cut/chinar.webp";
import chinarCollar from "@/assets/cut/chinar-collar.webp";
import arghya from "@/assets/cut/arghya.webp";
import samandar from "@/assets/cut/samandar.webp";
import samandarSleeve from "@/assets/cut/samandar-sleeve.webp";
import dori from "@/assets/cut/dori.webp";
import mela from "@/assets/cut/mela.webp";
import melaBack from "@/assets/cut/mela-back.webp";
import neelkanth from "@/assets/cut/neelkanth.webp";
import sindoor from "@/assets/cut/sindoor.webp";
import bagh from "@/assets/cut/bagh.webp";
import kattha from "@/assets/cut/kattha.webp";
import gulbagh from "@/assets/cut/gulbagh.webp";
import tesu from "@/assets/cut/tesu.webp";
import latkan from "@/assets/cut/latkan.webp";
import neel from "@/assets/cut/neel.webp";

export type Shot = { src: StaticImageData; alt: L };
export type Design = {
  slug: string;
  name: L;
  meaning: L;
  categories: CollectionSlug[];
  summary: L;
  details: L[];
  world: string;
  ink: "dark" | "light";
  shots: Shot[];
  aiStyled?: boolean;
  onRail?: boolean;
};

const l = (en: string, hi: string): L => ({ en, hi });

export const designs: Design[] = [
  {
    slug: "mor-mahal", name: l("Mor Mahal", "मोर महल"), meaning: l("the peacock palace", "मोरों का महल"), categories: ["designer-blouses", "festive-wedding"], world: "#ffb21f", ink: "dark", onRail: true,
    summary: l("Peacocks stand under palace arches across the front. The back stays plain, so the hand-made latkans get the last word.", "सामने महल की मेहराबों के नीचे मोर खड़े हैं। पीठ सादी रखी है, ताकि हाथ से बने लटकन की बात अलग रहे।"),
    details: [l("Peacock and arch embroidery with sequins", "मोर और मेहराब की कढ़ाई, सितारों के साथ"), l("Tie-up dori at the back", "पीठ पर बाँधने वाली डोरी"), l("Embroidered latkans to match", "मेल खाते कढ़ाईदार लटकन"), l("Light piping around the neck", "गले पर हल्की पाइपिंग")],
    shots: [{ src: mor, alt: l("Navy blouse front with embroidered peacocks and arches", "मोर और मेहराब की कढ़ाई वाला नेवी ब्लाउज़, सामने से") }, { src: morBack, alt: l("Back of the navy blouse with tie-up dori", "नेवी ब्लाउज़ की पीठ, डोरी के साथ") }, { src: morTassels, alt: l("Pair of embroidered navy latkans", "कढ़ाई वाले नेवी लटकन की जोड़ी") }],
  },
  {
    slug: "jharokha", name: l("Jharokha", "झरोखा"), meaning: l("the arched window", "मेहराब वाली खिड़की"), categories: ["designer-blouses", "festive-wedding"], world: "#0f5a48", ink: "light", onRail: true,
    summary: l("The back opens like a palace window: one pointed arch, framed in lace, set into rani-pink brocade.", "पीठ किसी महल की खिड़की की तरह खुलती है: रानी गुलाबी ब्रोकेड में एक नुकीली मेहराब, लेस से सजी।"),
    details: [l("Pointed-arch back opening", "पीठ पर नुकीली मेहराब"), l("Lace frame and fine piping", "लेस का घेरा और बारीक पाइपिंग"), l("Brocade sleeves and lower band", "ब्रोकेड की आस्तीन और निचली पट्टी")],
    shots: [{ src: jharokha, alt: l("Pink brocade blouse with a lace-framed arched back", "लेस वाली मेहराबदार पीठ का गुलाबी ब्रोकेड ब्लाउज़") }],
  },
  {
    slug: "chinar", name: l("Chinar", "चिनार"), meaning: l("after Kashmir's great tree", "कश्मीर के पेड़ के नाम पर"), categories: ["designer-suits", "salwar-suits", "kurtis-kurtas"], world: "#bfe0d6", ink: "dark", onRail: true,
    summary: l("Roses and vines climb the whole kurta. The collar and placket stay plain wine so nothing interrupts them.", "पूरे कुर्ते पर गुलाब और बेलें चढ़ती हैं। कॉलर और बटन पट्टी सादी रखी है, ताकि बेल कहीं न टूटे।"),
    details: [l("All-over floral thread embroidery", "पूरे कपड़े पर फूलों की कढ़ाई"), l("Stand collar with a button placket", "खड़ा कॉलर और बटन पट्टी"), l("Worked border at the hem", "घेर पर सजा हुआ बॉर्डर"), l("Matching wine salwar", "मेल खाती वाइन रंग की सलवार")],
    shots: [{ src: chinar, alt: l("Wine kurta panel covered in floral embroidery", "फूलों की कढ़ाई वाला वाइन कुर्ता") }, { src: chinarCollar, alt: l("Finished kurta with stand collar and buttons", "खड़े कॉलर और बटन वाला तैयार कुर्ता") }],
  },
  {
    slug: "arghya", name: l("Arghya", "अर्घ्य"), meaning: l("the offering to the sun", "सूर्य को अर्पण"), categories: ["festive-wedding", "custom-designed"], world: "#3a1a6b", ink: "light", onRail: true,
    summary: l("A hand-painted saree. The sun looks on as a family carries baskets of fruit into the river.", "हाथ से रंगी साड़ी। सूरज देख रहा है, और परिवार फलों की टोकरियाँ लेकर नदी में उतर रहा है।"),
    details: [l("Hand-painted scene", "हाथ से रंगा दृश्य"), l("Lotus and diya borders", "कमल और दीये का बॉर्डर"), l("Lace along the edge", "किनारे पर लेस")],
    shots: [{ src: arghya, alt: l("Yellow saree painted with a sun and people carrying offerings", "सूरज और अर्घ्य ले जाते लोगों वाली पीली साड़ी") }],
  },
  {
    slug: "samandar", name: l("Samandar", "समंदर"), meaning: l("the sea", "सागर"), categories: ["designer-blouses", "contemporary-ethnic", "festive-wedding"], world: "#ff6a3d", ink: "dark", onRail: true,
    summary: l("The saree's own mirror border became the cuffs. Above them, the sleeve folds into fine pleats.", "साड़ी के शीशे वाले बॉर्डर से ही आस्तीन का कफ़ बना। उसके ऊपर बारीक प्लीट।"),
    details: [l("Pleated sleeves", "प्लीट वाली आस्तीन"), l("Cuffs cut from the saree border", "साड़ी के बॉर्डर से कटा कफ़"), l("Piped sweetheart neckline", "पाइपिंग वाला स्वीटहार्ट गला")],
    shots: [{ src: samandarSleeve, alt: l("Teal sleeve with pleats and a mirror-work cuff", "प्लीट और शीशे के काम वाली फ़िरोज़ी आस्तीन") }, { src: samandar, alt: l("Front of the teal satin blouse", "फ़िरोज़ी साटन ब्लाउज़, सामने से") }],
  },
  {
    slug: "tesu", name: l("Tesu", "टेसू"), meaning: l("flame of the forest", "जंगल की आग"), categories: ["designer-suits", "festive-wedding"], world: "#1d2a6b", ink: "light", onRail: true,
    summary: l("A floor-sweeping flared suit in flame orange, worn with a bandhani dupatta edged in lace.", "टेसू के फूल जैसा नारंगी घेरदार सूट, साथ में लेस वाला बाँधनी दुपट्टा।"),
    details: [l("Full flare from the waist", "कमर से पूरा घेर"), l("Sheer full sleeves", "पारदर्शी पूरी आस्तीन"), l("Bandhani dupatta with lace border", "लेस बॉर्डर वाला बाँधनी दुपट्टा")],
    shots: [{ src: tesu, alt: l("Flame-orange flared suit with bandhani dupatta", "बाँधनी दुपट्टे के साथ नारंगी घेरदार सूट") }],
  },
  {
    slug: "mela", name: l("Mela", "मेला"), meaning: l("the village fair", "गाँव का मेला"), categories: ["designer-blouses", "contemporary-ethnic"], world: "#6b1e5b", ink: "light", onRail: true,
    summary: l("Every colour at once on ivory: paisleys, flowers and sequins, front and back.", "सफ़ेद ज़मीन पर सारे रंग एक साथ: कैरी, फूल और सितारे, आगे भी, पीछे भी।"),
    details: [l("Multicolour embroidery with sequins", "रंगबिरंगी कढ़ाई और सितारे"), l("Large motifs placed on front and back", "आगे और पीछे बड़े बूटे"), l("Button-back opening", "पीछे बटन")],
    shots: [{ src: mela, alt: l("Ivory blouse with multicolour paisley embroidery, front", "रंगीन कैरी कढ़ाई वाला सफ़ेद ब्लाउज़, सामने से") }, { src: melaBack, alt: l("Back of the ivory embroidered blouse", "सफ़ेद कढ़ाईदार ब्लाउज़ की पीठ") }],
  },
  {
    slug: "neelkanth", name: l("Neelkanth", "नीलकंठ"), meaning: l("the blue-throated one", "नीले कंठ वाला"), categories: ["designer-blouses", "contemporary-ethnic"], world: "#7a1022", ink: "light", onRail: true,
    summary: l("Turquoise paisley that shifts with the light, closed at the wrist with a single button.", "फ़िरोज़ी कैरी, जो रोशनी के साथ रंग बदलती है। कलाई पर बस एक बटन।"),
    details: [l("Paisley jacquard", "कैरी वाला जैकार्ड"), l("Silver piping", "चाँदी जैसी पाइपिंग"), l("Buttoned cuff", "बटन वाला कफ़")],
    shots: [{ src: neelkanth, alt: l("Turquoise paisley blouse with a full sleeve", "पूरी आस्तीन वाला फ़िरोज़ी कैरी ब्लाउज़") }],
  },
  {
    slug: "dori", name: l("Dori", "डोरी"), meaning: l("the cord", "बाँधने वाली डोर"), categories: ["designer-blouses", "festive-wedding"], world: "#c8e63c", ink: "dark",
    summary: l("Cords cross over an open keyhole and fall into little brocade tassels.", "खुले कीहोल पर डोरियाँ एक दूसरे को काटती हैं और ब्रोकेड के लटकन पर रुकती हैं।"),
    details: [l("Keyhole back framed in lace", "लेस से घिरा कीहोल"), l("Metallic dori", "चमकीली डोरी"), l("Brocade latkans", "ब्रोकेड के लटकन")],
    shots: [{ src: dori, alt: l("Rose blouse with a keyhole back, cords and latkans", "कीहोल पीठ, डोरी और लटकन वाला गुलाबी ब्लाउज़") }],
  },
  {
    slug: "gulbagh", name: l("Gulbagh", "गुलबाग़"), meaning: l("the flower garden", "फूलों का बाग़"), categories: ["kurtis-kurtas", "contemporary-ethnic"], world: "#f7a8bd", ink: "dark",
    summary: l("Small red blooms on white, with a neat stand collar that parts at the throat.", "सफ़ेद पर छोटे लाल फूल, और गले पर हल्का सा खुलता खड़ा कॉलर।"),
    details: [l("Botanical print", "फूलों वाला प्रिंट"), l("Split stand collar", "बीच से खुला खड़ा कॉलर"), l("Shaped with darts", "डार्ट से दिया आकार")],
    shots: [{ src: gulbagh, alt: l("White floral print top with a stand collar", "खड़े कॉलर वाला सफ़ेद फूलदार टॉप") }],
  },
  {
    slug: "sindoor", name: l("Sindoor", "सिंदूर"), meaning: l("the red of beginnings", "शुरुआत का लाल"), categories: ["designer-blouses", "festive-wedding"], world: "#a9d8e8", ink: "dark",
    summary: l("A classic red blouse, with the woven border set straight on both cuffs.", "एक सदाबहार लाल ब्लाउज़, दोनों कफ़ पर सीधा बैठा बुना हुआ बॉर्डर।"),
    details: [l("Woven border cuffs", "बुने बॉर्डर का कफ़"), l("Fine piping at the neck", "गले पर बारीक पाइपिंग"), l("Elbow sleeves", "कोहनी तक आस्तीन")],
    shots: [{ src: sindoor, alt: l("Red blouse with patterned border cuffs", "बॉर्डर वाले कफ़ का लाल ब्लाउज़") }],
  },
  {
    slug: "bagh", name: l("Bagh", "बाग़"), meaning: l("the garden", "बग़ीचा"), categories: ["designer-blouses", "contemporary-ethnic"], world: "#ff8fa3", ink: "dark",
    summary: l("A busy teal garden print, sharpened with one line of rust piping.", "फ़िरोज़ी बाग़ का प्रिंट, और उसे सँवारती जंग रंग की एक पाइपिंग।"),
    details: [l("Paisley and flower print", "कैरी और फूलों का प्रिंट"), l("Contrast piping", "अलग रंग की पाइपिंग"), l("Wide neckline", "चौड़ा गला")],
    shots: [{ src: bagh, alt: l("Teal paisley print blouse", "फ़िरोज़ी कैरी प्रिंट ब्लाउज़") }],
  },
  {
    slug: "kattha", name: l("Kattha", "कत्था"), meaning: l("the deep betel brown", "पान वाला गहरा रंग"), categories: ["designer-blouses"], world: "#e3c93a", ink: "dark",
    summary: l("Plain and quiet through the body, then a band of tiny woven coins at each wrist.", "पूरा ब्लाउज़ सादा और शांत, फिर हर कलाई पर बुने हुए छोटे सिक्कों की पट्टी।"),
    details: [l("Long sleeves", "लंबी आस्तीन"), l("Woven border at the cuffs", "कफ़ पर बुना बॉर्डर"), l("Fitted waistband", "फ़िटेड कमर पट्टी")],
    shots: [{ src: kattha, alt: l("Deep maroon blouse with woven border cuffs", "बुने बॉर्डर वाला गहरा मरून ब्लाउज़") }],
  },
  {
    slug: "latkan", name: l("Latkan", "लटकन"), meaning: l("the one that sways", "जो झूलता रहे"), categories: ["accents"], world: "#12a5a8", ink: "dark", onRail: true,
    summary: l("Velvet squares edged in lace, with gathered cones that swing when you walk.", "लेस लगे मख़मली चौकोर, और नीचे झूलते हुए फुँदने।"),
    details: [l("Velvet with lace edging", "मख़मल और लेस"), l("Gathered, embroidered cones", "कढ़ाईदार फुँदने"), l("Made for blouses, lehengas and potlis", "ब्लाउज़, लहंगे और पोटली के लिए")],
    shots: [{ src: latkan, alt: l("Maroon velvet latkans", "मरून मख़मली लटकन") }],
  },
  {
    slug: "neel", name: l("Neel", "नील"), meaning: l("indigo", "नीला रंग"), categories: ["designer-suits", "kurtis-kurtas", "contemporary-ethnic"], world: "#f2a65a", ink: "dark", aiStyled: true,
    summary: l("An idea for an indigo flared suit: a dotted yoke, covered buttons and scalloped trousers.", "नीले घेरदार सूट का एक ख़याल: बिंदी वाला योक, कपड़े के बटन और लहरदार किनारे की पैंट।"),
    details: [l("Contrast yoke with covered buttons", "अलग योक और कपड़े के बटन"), l("Wide flare", "चौड़ा घेर"), l("Scalloped hems", "लहरदार किनारा")],
    shots: [{ src: neel, alt: l("AI visualisation of an indigo flared suit on a model", "नीले घेरदार सूट की AI से बनी तस्वीर") }],
  },
];

export const designBySlug = (s: string) => designs.find((d) => d.slug === s);
export const designsIn = (c: CollectionSlug) => designs.filter((d) => d.categories.includes(c));
export const railDesigns = designs.filter((d) => d.onRail);
