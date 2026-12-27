export function Marquee({ items, className = "", reverse = false }: { items: string[]; className?: string; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap py-4" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className={i % 2 ? "font-display italic" : "font-display"}>{t}</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-sindoor" fill="none"><path d="M4 12h16M12 4v16M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="2.5 2" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}
