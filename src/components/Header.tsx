"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/config/site";
import { Monogram, Wordmark } from "./Logo";
import { waLink, compose } from "@/lib/whatsapp";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
    setSolid(y > 40);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-110%" : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${solid && !open ? "bg-khadi/85 backdrop-blur-md" : ""}`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
            <Monogram className="h-10 w-10 transition-transform duration-700 group-hover:rotate-[200deg]" />
            <Wordmark />
          </Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {nav.slice(0, 5).map((n) => (
              <Link key={n.href} href={n.href} className={`hover-underline text-sm font-semibold ${pathname.startsWith(n.href) ? "text-sindoor" : ""}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={waLink(compose("Hello", [`Namaste ${site.designer} ji, I'd like to talk about an outfit.`]))} target="_blank" rel="noopener" className="hidden rounded-full bg-kohl px-5 py-2.5 text-sm font-semibold text-khadi transition-colors hover:bg-sindoor sm:inline-flex">
              Enquire
            </a>
            <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="site-menu" className="relative flex h-11 w-11 items-center justify-center rounded-full border border-kohl/30" aria-label={open ? "Close menu" : "Open menu"}>
              <span className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal
            aria-label="Site menu"
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-30 overflow-y-auto bg-indigo-deep text-khadi"
          >
            <div className="mx-auto grid min-h-full max-w-[1500px] gap-10 px-5 pb-12 pt-28 md:grid-cols-[1.4fr_1fr] md:px-10">
              <ul className="flex flex-col">
                {nav.map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="border-b border-dashed border-khadi/20">
                    <Link href={n.href} className="group flex items-baseline gap-5 py-3 md:py-4">
                      <span className="font-hand text-sm text-haldi">{n.no}</span>
                      <span className="font-display text-4xl transition-all duration-500 group-hover:translate-x-3 group-hover:italic group-hover:text-haldi md:text-6xl">{n.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col justify-end gap-6 text-khadi/80">
                <p className="font-display text-2xl italic leading-snug text-khadi">“Every piece here passed through one pair of hands.”</p>
                <div className="space-y-2 text-sm">
                  <a className="hover-underline block" href={site.instagram.url} target="_blank" rel="noopener">Instagram · @{site.instagram.handle}</a>
                  {site.email && <a className="hover-underline block" href={`mailto:${site.email}`}>{site.email}</a>}
                  <p>{site.hours}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
