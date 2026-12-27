import type { Metadata } from "next";
import { StoryForm } from "@/components/StoryForm";
import { testimonials } from "@/content/testimonials";
import { asLang, pageMeta, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMeta(asLang((await params).lang), "/stories", { en: "Customer stories", hi: "ग्राहकों की बातें" }, { en: "Real words from women who wear Shilpa's work.", hi: "शिल्पा का काम पहनने वाली महिलाओं के अपने शब्द।" });
}

export default async function Page({ params }: LangParams) {
  const hi = asLang((await params).lang) === "hi";
  return (
    <section className="min-h-screen bg-[#bfe0d6] pb-24 pt-32 gutter md:pt-40">
      <h1 className="max-w-[13ch] font-display text-[clamp(3rem,10vw,9rem)]">{testimonials.length ? (hi ? "जिन्होंने पहना, उनसे सुनिए" : "Ask the women who wear it") : hi ? "पहली कहानी आपकी हो सकती है" : "The first story could be yours"}</h1>
      {testimonials.length > 0 ? (
        <ul className="my-16 grid gap-10 md:grid-cols-2">{testimonials.map((x) => <li key={x.name + x.piece}><blockquote className="h-mid">{x.quote}</blockquote><p className="mt-4 text-lg">{x.name}, {x.piece}</p></li>)}</ul>
      ) : (
        <p className="mt-5 max-w-[48ch] text-xl">{hi ? "यहाँ सिर्फ़ असली ग्राहकों की बातें लगेंगी। शिल्पा ने आपके लिए कुछ सिला है? बताइए।" : "Only real customers will ever appear here. If Shilpa has stitched something for you, tell her how it felt."}</p>
      )}
      <div className="mt-14"><StoryForm /></div>
    </section>
  );
}
