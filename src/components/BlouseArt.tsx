"use client";
import { motion } from "motion/react";
import { useId } from "react";
import { closed, depthY, fabrics, neckPath, trims, type Spec } from "@/lib/blouse";

export const BODY = "M296 78C330 92 470 92 504 78L588 112C604 190 584 236 578 286C572 372 580 420 590 492C480 516 320 516 210 492C220 420 228 372 222 286C216 236 196 190 212 112Z";
export const ARM: Record<Spec["sleeve"], string> = {
  cap: "M588 112C628 132 656 172 676 222L590 262C578 232 584 180 588 112Z",
  elbow: "M588 112C644 140 690 220 722 318L624 352C604 304 588 276 580 246C586 200 590 160 588 112Z",
  full: "M588 112C654 150 716 280 758 474L676 494C648 392 604 312 580 250C586 200 590 160 588 112Z",
  puff: "M588 112C682 84 764 170 740 262C732 292 716 300 700 304L604 316C584 292 578 262 580 246C586 200 590 160 588 112Z",
};
const HEM: Record<Spec["sleeve"], string> = { cap: "M676 222L590 262", elbow: "M722 318L624 352", full: "M758 474L676 494", puff: "M702 303L604 316" };

export function BlouseArt({ s, className = "" }: { s: Spec; className?: string }) {
  const id = useId().replace(/:/g, "");
  const f = fabrics[s.fabric];
  const tr = trims[s.trim].col;
  const np = neckPath(s);
  const open = !closed(s.neck);
  const hole = open ? `${np}V20H200V20Z` : np;
  const by = depthY(s);
  const hw = s.width * 15.5;
  const ty = open ? 128 : 122;
  const trans = { type: "spring" as const, stiffness: 130, damping: 16 };
  const lace = (d: string, key: string) => (
    <g key={key} fill="none" strokeLinecap="round">
      <motion.path initial={false} animate={{ d }} transition={trans} stroke="#24081f" strokeOpacity=".4" strokeWidth="15" transform="translate(2 4)" />
      <motion.path initial={false} animate={{ d }} transition={trans} stroke={tr} strokeWidth="12" />
      <motion.path initial={false} animate={{ d }} transition={trans} stroke="#fff" strokeOpacity=".75" strokeWidth="6" strokeDasharray="0.1 9.500" />
      <motion.path initial={false} animate={{ d }} transition={trans} stroke="#24081f" strokeOpacity=".5" strokeWidth="1.500" />
    </g>
  );
  const fill = f.img ? `url(#${id}f)` : f.col;
  return (
    <svg viewBox="20 40 760 500" className={className} aria-hidden>
      <defs>
        <pattern id={`${id}f`} width="190" height="190" patternUnits="userSpaceOnUse">
          <rect width="190" height="190" fill={f.col} />
          {f.img && <image href={f.img} width="190" height="190" preserveAspectRatio="xMidYMid slice" />}
        </pattern>
        <linearGradient id={`${id}s`} x1="0" x2="1">
          <stop offset="0" stopColor="#24081f" stopOpacity=".62" /><stop offset=".16" stopColor="#24081f" stopOpacity=".08" /><stop offset=".34" stopColor="#fff" stopOpacity=".26" /><stop offset=".5" stopColor="#24081f" stopOpacity=".14" /><stop offset=".68" stopColor="#fff" stopOpacity=".2" /><stop offset=".86" stopColor="#24081f" stopOpacity=".1" /><stop offset="1" stopColor="#24081f" stopOpacity=".62" />
        </linearGradient>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2=".9" y2=".6">
          <stop offset="0" stopColor="#24081f" stopOpacity=".5" /><stop offset=".45" stopColor="#fff" stopOpacity=".24" /><stop offset="1" stopColor="#24081f" stopOpacity=".55" />
        </linearGradient>
        <mask id={`${id}m`}>
          <rect width="800" height="600" fill="#fff" />
          <motion.path initial={false} animate={{ d: hole }} transition={trans} fill="#000" />
        </mask>
        <clipPath id={`${id}c`}><path d={BODY} /></clipPath>
      </defs>
      <ellipse cx="400" cy="516" rx="250" ry="15" fill="#24081f" opacity=".22" />
      <path d="M296 84C330 128 470 128 504 84L580 116V480H220V116Z" fill={f.col} />
      <path d="M296 84C330 128 470 128 504 84L580 116V480H220V116Z" fill="#24081f" opacity=".5" />
      <path d="M400 116V480" stroke="#fff" strokeOpacity=".2" strokeWidth="2" strokeDasharray="8 6" />
      {[0, 1].map((k) => (
        <g key={k} transform={k ? "translate(800 0) scale(-1 1)" : undefined}>
          <motion.path initial={false} animate={{ d: ARM[s.sleeve] }} transition={trans} fill={fill} />
          <motion.path initial={false} animate={{ d: ARM[s.sleeve] }} transition={trans} fill={`url(#${id}a)`} />
          {s.sleeve === "puff" && <path d="M604 128C660 130 700 190 690 290M598 150C640 170 660 220 654 300M592 180C614 210 624 260 624 306" stroke="#24081f" strokeOpacity=".4" strokeWidth="3" fill="none" />}
          {lace(HEM[s.sleeve], "h")}
        </g>
      ))}
      <g mask={`url(#${id}m)`}>
        <path d={BODY} fill={fill} />
        <path d={BODY} fill={`url(#${id}s)`} />
        <path d="M588 112C604 190 584 236 578 286M212 112C196 190 216 236 222 286" stroke="#24081f" strokeOpacity=".5" strokeWidth="3" fill="none" />
        <path d="M300 492C296 430 300 380 312 330M500 492C504 430 500 380 488 330" stroke="#24081f" strokeOpacity=".45" strokeWidth="2.500" strokeDasharray="7 5" fill="none" />
      </g>
      <g clipPath={`url(#${id}c)`}>{lace("M206 484C320 508 480 508 594 484", "hem")}</g>
      {lace(np, "neck")}
      {s.dori && (
        <g fill="none" strokeLinecap="round">
          <motion.path initial={false} animate={{ d: open ? `M${400 - hw - 4} ${ty}Q370 ${ty + 26} 400 ${ty + 14}Q430 ${ty + 26} ${400 + hw + 4} ${ty}` : `M392 ${ty}Q400 ${ty + 8} 408 ${ty}` }} transition={trans} stroke={tr} strokeWidth="6" />
          <path d={`M400 ${ty + 14}c-40-34-66 6-34 16 14 4 26-6 34-16 40-34 66 6 34 16-14 4-26-6-34-16`} stroke={tr} strokeWidth="5.500" />
          {[-1, 1].map((k) => {
            const len = Math.max(20, Math.min(110, by - ty - 105)) + (k > 0 ? 22 : 0);
            return (
              <g key={k} className="sway" style={{ transformOrigin: `400px ${ty + 14}px`, animationDelay: `${k * 0.7}s` }}>
                <path d={`M400 ${ty + 14}q${k * 26} ${len * 0.4} ${k * 20} ${len}`} stroke={tr} strokeWidth="5" />
                {s.latkan && (
                  <g transform={`translate(${400 + k * 20} ${ty + 10 + len})`} stroke="none">
                    <path d="M0-4L22 22 0 48-22 22Z" fill={fill} stroke={tr} strokeWidth="5" />
                    <path d="M0 46l15 38c-9 7-21 7-30 0Z" fill={f.col} />
                    <path d="M-15 84c9 7 21 7 30 0" stroke={tr} strokeWidth="6" fill="none" strokeDasharray="0.1 7" strokeLinecap="round" />
                    <path d="M-15 84c9 7 21 7 30 0" stroke={tr} strokeWidth="2.500" fill="none" />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
