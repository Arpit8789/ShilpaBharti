import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-hand text-2xl text-sindoor">a dropped stitch</p>
      <h1 className="display-xxl mt-2">4<em className="text-sindoor">0</em>4</h1>
      <p className="mt-6 max-w-md text-kohl/70">This page slipped off the needle. Let&apos;s get you back to the table.</p>
      <Link href="/" className="mt-10 rounded-full bg-kohl px-7 py-4 text-sm font-semibold text-khadi hover:bg-sindoor">Back home</Link>
    </section>
  );
}
