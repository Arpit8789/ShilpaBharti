import { PageIntro } from "@/components/PageIntro";
import { CollectionIndex } from "@/components/CollectionIndex";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Collections",
  description: "Designer blouses, designer suits, salwar suits, kurtis, lehengas, festive & wedding wear, contemporary ethnic and custom-designed outfits — all hand-stitched at Taanka.",
  path: "/collections",
});

export default function CollectionsPage() {
  return (
    <>
      <PageIntro no="02" eyebrow="Collections" hindi="संग्रह" title="Nine drawers in one cupboard." lede="Collections here aren't stock on a shelf — they're the kinds of garments she makes. Everything is stitched to order, to your measure." />
      <section className="px-5 pb-32 md:px-10"><div className="mx-auto max-w-[1500px]"><CollectionIndex /></div></section>
    </>
  );
}
