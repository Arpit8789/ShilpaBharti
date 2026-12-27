"use client";
import { motion, useScroll, useSpring } from "motion/react";

export function TapeProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[5px]">
      <motion.div
        className="h-full origin-left bg-haldi"
        style={{
          scaleX: x,
          backgroundImage: "repeating-linear-gradient(90deg, rgb(23 21 28 / .55) 0 1px, transparent 1px 8px), repeating-linear-gradient(90deg, rgb(23 21 28 / .8) 0 1px, transparent 1px 40px)",
          backgroundSize: "100% 3px, 100% 5px",
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  );
}
