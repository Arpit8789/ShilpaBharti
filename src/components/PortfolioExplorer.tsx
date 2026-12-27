"use client";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { designs } from "@/content/designs";
import { collections } from "@/content/collections";
import { DesignTile } from "./DesignTile";

export function PortfolioExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const [active, setActive] = useState<string>(params.get("c") ?? "all");
  const available = collections.filter((c) => designs.some((d) => d.categories.includes(c.slug)));
  const list = useMemo(() => (active === "all" ? designs : designs.filter((d) => d.categories.includes(active as never))), [active]);

  const choose = (slug: string) => {
    setActive(slug);
    router.replace(slug === "all" ? "/portfolio" : `/portfolio?c=${slug}`, { scroll: false });
  };

  return (
    <LayoutGroup>
      <div className="sticky top-0 z-20 -mx-5 mb-12 overflow-x-auto bg-khadi/90 px-5 py-4 backdrop-blur-md no-scrollbar md:-mx-10 md:px-10" role="toolbar" aria-label="Filter by collection">
        <div className="flex w-max gap-2">
          {[{ slug: "all", title: "Everything" }, ...available].map((c) => {
            const on = active === c.slug;
            return (
              <button key={c.slug} onClick={() => choose(c.slug)} aria-pressed={on} className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${on ? "text-khadi" : "text-kohl/70 hover:text-kohl"}`}>
                {on && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-kohl" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="relative">{c.title}</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="mb-8 font-hand text-lg text-thread" aria-live="polite">{list.length} {list.length === 1 ? "piece" : "pieces"} on the table</p>
      <motion.div layout className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((d, i) => (
            <div key={d.slug} className={i % 3 === 1 ? "lg:translate-y-16" : ""}>
              <DesignTile d={d} index={i} tall={i % 4 === 0} />
            </div>
          ))}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
}
