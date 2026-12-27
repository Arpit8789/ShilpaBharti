import Link from "next/link";

export function Lost() {
  return (
    <section className="flex min-h-screen flex-col justify-center gap-6 bg-genda gutter">
      <h1 className="font-display text-[clamp(3.4rem,12vw,11rem)]">The thread broke</h1>
      <p className="text-2xl">धागा टूट गया। This page isn&apos;t here.</p>
      <Link href="/" className="btn self-start">Go home / वापस चलें</Link>
    </section>
  );
}
