"use client";
import { useEffect, useRef } from "react";

export function ThreadCursor() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return;
    const looks = [["var(--thread)", "#ff5d17"], ["#ff3d8b", "#ffd23f"], ["#fff4dd", "#c8102e"], ["#17c3c6", "#ffb21f"]];
    let turn = 0;
    const bloom = (e: MouseEvent) => {
      if (!e.detail || (e.target as Element).closest?.("input,textarea,select,label")) return;
      const [petal, heart] = looks[turn++ % looks.length];
      const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("viewBox", "-40 -40 80 80");
      s.setAttribute("class", "bloom");
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      const petals = Array.from({ length: 7 }, (_, i) => `<g transform="rotate(${(i * 360) / 7})"><path class="petal" style="animation-delay:${i * 38}ms" d="M0-5C-11-14-9-29 0-31 9-29 11-14 0-5Z" fill="${petal}" stroke="#24081f" stroke-width="1.6"/><path class="petal" style="animation-delay:${i * 38 + 90}ms" d="M0-10V-23" stroke="#24081f" stroke-opacity=".45" stroke-width="1.6" stroke-dasharray="3 2.500"/></g>`).join("");
      s.innerHTML = `${petals}<circle r="6.500" fill="${heart}" stroke="#24081f" stroke-width="1.6"/>`;
      document.body.append(s);
      s.addEventListener("animationend", (a) => { if (a.target === s) s.remove(); });
    };
    addEventListener("click", bloom);

    const c = ref.current!;
    const g = c.getContext("2d")!;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0;
    const N = 26;
    const p = Array.from({ length: N }, () => ({ x: -50, y: -50, ox: -50, oy: -50 }));
    const m = { x: -50, y: -50, seen: false };
    let idle = 0;
    const dpr = Math.min(2, devicePixelRatio);
    const size = () => {
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
    };
    const step = () => {
      raf = 0;
      let moving = 0;
      p[0].x = m.x;
      p[0].y = m.y;
      for (let i = 1; i < N; i++) {
        const q = p[i];
        const vx = (q.x - q.ox) * 0.9;
        const vy = (q.y - q.oy) * 0.9;
        q.ox = q.x;
        q.oy = q.y;
        q.x += vx;
        q.y += vy + 0.32;
        moving += Math.abs(vx) + Math.abs(vy);
      }
      for (let k = 0; k < 5; k++)
        for (let i = 1; i < N; i++) {
          const a = p[i - 1];
          const b = p[i];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          const f = (d - 5.2) / d;
          if (i > 1) {
            a.x += dx * f * 0.5;
            a.y += dy * f * 0.5;
            b.x -= dx * f * 0.5;
            b.y -= dy * f * 0.5;
          } else {
            b.x -= dx * f;
            b.y -= dy * f;
          }
        }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, innerWidth, innerHeight);
      g.lineCap = g.lineJoin = "round";
      const path = () => {
        g.beginPath();
        g.moveTo(p[0].x, p[0].y);
        for (let i = 1; i < N - 1; i++) g.quadraticCurveTo(p[i].x, p[i].y, (p[i].x + p[i + 1].x) / 2, (p[i].y + p[i + 1].y) / 2);
        g.stroke();
      };
      g.strokeStyle = "#24081f";
      g.lineWidth = 4;
      path();
      g.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--thread");
      g.lineWidth = 2.2;
      path();
      idle = moving < 0.6 ? idle + 1 : 0;
      if (idle < 40) raf = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!m.seen) {
        m.seen = true;
        p.forEach((q) => Object.assign(q, { x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY }));
      }
      m.x = e.clientX;
      m.y = e.clientY;
      idle = 0;
      if (!raf) raf = requestAnimationFrame(step);
    };
    if (fine) {
      size();
      addEventListener("resize", size);
      addEventListener("pointermove", move);
    }
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("click", bloom);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[80] h-full w-full" />;
}
