import { Suspense } from "react";
import { PageIntro } from "@/components/PageIntro";
import { PortfolioExplorer } from "@/components/PortfolioExplorer";
import { pageMeta } from "@/lib/seo";
import { designs } from "@/content/designs";

export const metadata = pageMeta({
  title: "Design Portfolio",
  description: "Explore hand-stitched designer blouses, suits, hand-painted sarees and latkans — every piece designed and made by Shilpa at Taanka.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageIntro no="01" eyebrow="Design portfolio" hindi="काम" title="The archive of her table." lede={`${designs.length} pieces so far, each photographed as it was finished. Tap any one to see the details and ask for something like it.`} />
      <section className="px-5 pb-32 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <Suspense fallback={null}><PortfolioExplorer /></Suspense>
        </div>
      </section>
    </>
  );
}
