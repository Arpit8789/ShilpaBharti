import { PageIntro } from "@/components/PageIntro";
import { Testimonials } from "@/components/Testimonials";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Customer Stories",
  description: "Genuine words from women who have worn Taanka — and a place to share your own.",
  path: "/stories",
});

export default function StoriesPage() {
  return (
    <>
      <PageIntro no="06" eyebrow="Customer stories" hindi="कहानी" title="Worn, and remembered." />
      <section className="px-5 pb-32 md:px-10"><div className="mx-auto max-w-[1500px]"><Testimonials /></div></section>
    </>
  );
}
