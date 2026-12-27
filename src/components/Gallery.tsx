"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { collections, type CollectionSlug } from "@/content/collections";
import { designs, designsIn } from "@/content/designs";
import { useApp } from "./App";
import { Tile } from "./Reveal";

const TALL = new Set(["chinar", "arghya", "tesu", "neel", "latkan"]);

export function Gallery() {
  const { t, lang } = useApp();
  const [c, setC] = useState<CollectionSlug | "all">("all");
  const list = c === "all" ? designs : designsIn(c);
  return (
    <>
      <div className="flex gap-2.5 overflow-x-auto py-3 gutter md:flex-wrap" role="group" aria-label={lang === "hi" ? "चुनें" : "Filter"}>
        <button className="chip shrink-0" aria-pressed={c === "all"} onClick={() => setC("all")}>{lang === "hi" ? "सब कुछ" : "Everything"}</button>
        {collections.filter((x) => designsIn(x.slug).length).map((x) => <button key={x.slug} className="chip shrink-0" aria-pressed={c === x.slug} onClick={() => setC(x.slug)}>{t(x.title)}</button>)}
      </div>
      <motion.div layout className="mt-5 grid grid-flow-dense md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((d, i) => (
            <div key={d.slug} className={`grid ${TALL.has(d.slug) ? "md:row-span-2" : ""}`}><Tile d={d} tall={TALL.has(d.slug)} priority={i < 2} /></div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
