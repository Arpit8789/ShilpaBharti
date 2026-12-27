import { PageIntro } from "@/components/PageIntro";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppButton } from "@/components/WhatsApp";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";
import { compose } from "@/lib/whatsapp";

export const metadata = pageMeta({
  title: "Contact",
  description: "Enquire about a design, a custom outfit or an alteration. Reach Taanka on WhatsApp, Instagram or through the enquiry form.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string }> }) {
  const { interest = "" } = await searchParams;
  const rows = [
    ["WhatsApp", site.whatsapp ? `+${site.whatsapp}` : "Tap the button — opens a chat"],
    ["Instagram", `@${site.instagram.handle}`, site.instagram.url],
    ...(site.email ? [["Email", site.email, `mailto:${site.email}`]] : []),
    ["Studio", site.city ? `${site.city}, ${site.country}` : `${site.country} · by appointment`],
    ["Hours", site.hours],
  ] as [string, string, string?][];

  return (
    <>
      <PageIntro no="07" eyebrow="Contact" hindi="संपर्क" title="Pull up a chair at her table." />
      <section className="px-5 pb-32 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <dl className="border-t border-dashed border-kohl/30">
              {rows.map(([k, v, href]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-dashed border-kohl/30 py-4 text-sm">
                  <dt className="eyebrow text-kohl/50">{k}</dt>
                  <dd className="text-right font-semibold">{href ? <a className="hover-underline" href={href} target="_blank" rel="noopener">{v}</a> : v}</dd>
                </div>
              ))}
            </dl>
            <WhatsAppButton className="mt-8" message={compose("Hello", [`Namaste ${site.designer} ji, I'd like to ask about an outfit.`])} label="Chat right now" variant="sindoor" />
            <p className="mt-6 font-hand text-lg text-thread">she replies personally — give her a little time if she&apos;s mid-stitch</p>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 className="mb-10 font-display text-4xl">Send an enquiry</h2>
            <EnquiryForm defaultInterest={interest} />
          </div>
        </div>
      </section>
    </>
  );
}
