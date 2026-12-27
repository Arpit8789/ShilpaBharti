export function ChalkNote({ children, className = "", arrow = "down-left" }: { children: React.ReactNode; className?: string; arrow?: "down-left" | "down-right" | "none" }) {
  return (
    <span className={`pointer-events-none inline-flex select-none flex-col font-hand text-lg leading-tight text-sindoor ${className}`}>
      <span className="-rotate-3">{children}</span>
      {arrow !== "none" && (
        <svg viewBox="0 0 80 40" className={`mt-1 h-7 w-14 ${arrow === "down-right" ? "self-end -scale-x-100" : ""}`} fill="none" aria-hidden>
          <path d="M70 4C52 6 22 10 10 32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8 22l2 11 10-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}
