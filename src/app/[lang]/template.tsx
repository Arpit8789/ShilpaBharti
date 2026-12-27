"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

let visited = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [wipe] = useState(visited);
  useEffect(() => { visited = true; }, []);
  return (
    <>
      {wipe && ["var(--color-genda)", "var(--color-jamun)", "var(--thread)"].map((c, i) => (
        <motion.div key={c} aria-hidden className="pointer-events-none fixed inset-0 origin-top" style={{ background: c, zIndex: 66 - i, borderBottom: "4px dashed rgba(36,8,31,.5)" }} initial={{ y: 0, skewY: 0 }} animate={{ y: "-125%", skewY: i % 2 ? 6 : -6 }} transition={{ duration: 0.7, delay: 0.06 + i * 0.08, ease: [0.7, 0, 0.2, 1] }} />
      ))}
      {children}
    </>
  );
}
