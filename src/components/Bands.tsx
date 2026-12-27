"use client";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/content/collections";
import { designsIn } from "@/content/designs";
import { href } from "@/lib/i18n";
import { useApp } from "./App";

export function Bands() {
  const { lang, t } = useApp();
  return (
    <ul>
      {collections.map((c) => {
        const d = designsIn(c.slug).filter((x) => !x.aiStyled).slice(0, 3);
        return (
          <li key={c.slug} style={{ backgroundColor: c.world }} className={c.ink === "light" ? "text-mist" : "text-jamun"}>
            <Link href={href(lang, `/collections/${c.slug}`)} className="group relative flex min-h-[250px] flex-col justify-center overflow-hidden py-8 gutter md:min-h-[260px] md:transition-[min-height] md:duration-500 md:ease-silk md:hover:min-h-[400px]">
              <div className="relative z-10 max-w-[62%] md:max-w-[52%]">
                <h2 className="h-big">{t(c.title)}</h2>
                <p className="mt-2 max-w-[36ch] text-lg">{t(c.body)}</p>
              </div>
              <div aria-hidden className="absolute inset-y-0 right-0 flex w-[44%] items-center justify-end md:right-[3vw] md:w-[46%]">
                {d.map((x, i) => (
                  <span key={x.slug} className={`relative h-[62%] w-full shrink-0 transition-transform duration-700 ease-silk group-hover:scale-110 md:h-[78%] md:w-1/2 ${i ? "hidden md:block" : ""} ${i === 1 ? "md:-ml-[14%] md:rotate-3 md:group-hover:rotate-6" : i === 2 ? "md:!hidden xl:!block xl:-ml-[14%] xl:-rotate-3" : "-rotate-2 group-hover:-rotate-6"}`}>
                    <Image src={x.shots[0].src} alt="" fill sizes="(min-width:768px) 28vw, 44vw" className="object-contain" />
                  </span>
                ))}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
