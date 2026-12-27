import { SplitWords, Reveal } from "./Reveal";

export function PageIntro({ no, eyebrow, title, hindi, lede, children }: { no: string; eyebrow: string; title: string; hindi?: string; lede?: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden px-5 pb-14 pt-36 md:px-10 md:pb-20 md:pt-44">
      {hindi && (
        <span aria-hidden lang="hi" className="outline-text pointer-events-none absolute -right-6 top-16 select-none font-hand text-[34vw] leading-none text-kohl/15 md:text-[22vw]">
          {hindi}
        </span>
      )}
      <div className="relative mx-auto max-w-7xl">
        <p className="eyebrow mb-6 flex items-center gap-3 text-sindoor">
          <span className="font-display text-base normal-case tracking-normal italic">№ {no}</span>
          <span className="h-px w-10 bg-current" />
          {eyebrow}
        </p>
        <h1 className="display-xl max-w-5xl">
          <SplitWords text={title} />
        </h1>
        {lede && (
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-kohl/75 md:ml-[18%]">{lede}</p>
          </Reveal>
        )}
        {children}
      </div>
    </header>
  );
}
