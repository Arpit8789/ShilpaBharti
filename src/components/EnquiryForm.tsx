"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Input, Select, Textarea } from "./Field";
import { collections } from "@/content/collections";
import { compose, line } from "@/lib/whatsapp";
import { site } from "@/config/site";
import { sendEnquiry, phoneOk } from "./send";
import { WaIcon } from "./WhatsApp";

export function EnquiryForm({ defaultInterest = "", tone = "light" }: { defaultInterest?: string; tone?: "light" | "dark" }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const err: Record<string, string> = {};
    if (!f.name?.trim()) err.name = "Please tell us your name";
    if (!phoneOk(f.phone ?? "")) err.phone = "A 10-digit number so she can reply";
    if (!f.message?.trim()) err.message = "A line or two about what you have in mind";
    setErrors(err);
    if (Object.keys(err).length) return;
    const interest = collections.find((c) => c.slug === f.interest)?.title ?? f.interest;
    const msg = compose("New enquiry", [
      `Namaste ${site.designer} ji,`,
      "",
      line("Name", f.name),
      line("Phone", f.phone),
      line("Email", f.email),
      line("Interested in", interest),
      line("Occasion", f.occasion),
      line("Needed by", f.date),
      "",
      line("Message", f.message),
    ]);
    setSentUrl(sendEnquiry("contact", f, msg));
  }

  return (
    <div className={tone === "dark" ? "text-khadi [&_input]:text-khadi [&_select]:text-khadi [&_textarea]:text-khadi" : ""}>
      <AnimatePresence mode="wait">
        {sentUrl ? (
          <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-10">
            <p className="font-display text-4xl italic">Thread passed. ✂︎</p>
            <p className="mt-4 max-w-md text-kohl/70">WhatsApp should have opened with your message ready — just press send. If it didn't, <a className="underline decoration-dashed" href={sentUrl} target="_blank" rel="noopener">open it here</a>.</p>
            <button onClick={() => setSentUrl(null)} className="mt-6 font-hand text-lg text-sindoor">send another →</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate className="grid gap-8 md:grid-cols-2" exit={{ opacity: 0 }}>
            <Input name="name" label="Your name" autoComplete="name" error={errors.name} required />
            <Input name="phone" label="WhatsApp number" type="tel" inputMode="tel" autoComplete="tel" error={errors.phone} required />
            <Input name="email" label="Email (optional)" type="email" autoComplete="email" />
            <Select name="interest" label="Interested in" defaultValue={defaultInterest} options={[{ value: "", label: "Something else / not sure" }, ...collections.map((c) => ({ value: c.slug, label: c.title }))]} />
            <Input name="occasion" label="Occasion" hint="wedding, puja, office, everyday…" />
            <Input name="date" label="Needed by" type="date" />
            <div className="md:col-span-2">
              <Textarea name="message" label="Tell her about it" error={errors.message} hint="fabric you have, a look you love, anything" />
            </div>
            <div className="flex flex-col items-start gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
              <p className="max-w-sm text-xs text-kohl/55">Your enquiry opens in WhatsApp, already written — nothing is sent until you press send.</p>
              <button type="submit" className="group inline-flex items-center gap-3 rounded-full bg-sindoor px-7 py-4 text-sm font-semibold text-paper transition hover:bg-kohl">
                <WaIcon /> Send enquiry <span className="transition group-hover:translate-x-1">→</span>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
