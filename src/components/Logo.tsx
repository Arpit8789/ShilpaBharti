import { site } from "@/config/site";

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden fill="none">
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3.2" />
      <path d="M18 20h28" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M32 20v26.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="32" cy="49.5" rx="1.6" ry="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M33.5 47.5c6-3 12-1 11.5-7.5-.4-5.4-8.6-4.6-8 .5.5 4 7 5 10 1" stroke="var(--color-sindoor)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 leading-none ${className}`}>
      <span className="font-display text-[1.55rem] font-medium tracking-[-0.04em]" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
        Taa<span className="italic text-sindoor">n</span>ka
      </span>
      <span className="font-hand text-[0.95rem] text-thread" lang="hi">{site.devanagari}</span>
    </span>
  );
}
