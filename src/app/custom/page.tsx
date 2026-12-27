import { PageIntro } from "@/components/PageIntro";
import { CustomStudio } from "@/components/CustomStudio";
import { ChalkNote } from "@/components/ChalkNote";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Custom Design Studio",
  description: "Request a custom-designed blouse, suit, lehenga or kurti. Share your idea, inspiration images, fabric and measurements — your brief goes straight to the designer on WhatsApp.",
  path: "/custom",
});

export default function CustomPage() {
  return (
    <>
      <PageIntro no="03" eyebrow="Custom design studio" hindi="आपका" title="Design it with her." lede="Five short steps. Your idea, your inspiration, your fabric and your measurements — gathered into one neat brief that lands on her WhatsApp.">
        <ChalkNote className="mt-8 md:ml-[60%]" arrow="down-left">your draft saves as you go</ChalkNote>
      </PageIntro>
      <section className="px-5 pb-32 md:px-10">
        <div className="mx-auto max-w-5xl bg-paper/70 p-5 shadow-[0_40px_80px_-50px_rgb(23_21_28/.5)] ring-1 ring-kohl/10 md:p-12">
          <CustomStudio />
        </div>
      </section>
    </>
  );
}
