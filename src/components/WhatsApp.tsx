"use client";
import { motion } from "motion/react";
import { waLink, compose } from "@/lib/whatsapp";
import { site } from "@/config/site";

export function WaIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
    </svg>
  );
}

export function WhatsAppButton({ message, label = "Enquire on WhatsApp", variant = "dark", className = "" }: { message: string; label?: string; variant?: "dark" | "light" | "sindoor"; className?: string }) {
  const styles = {
    dark: "bg-kohl text-khadi hover:bg-sindoor",
    light: "bg-khadi text-kohl hover:bg-haldi",
    sindoor: "bg-sindoor text-paper hover:bg-kohl",
  }[variant];
  return (
    <a href={waLink(message)} target="_blank" rel="noopener" className={`group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 ${styles} ${className}`}>
      <WaIcon />
      <span>{label}</span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </a>
  );
}

export function WhatsAppFloat() {
  return (
    <motion.a
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 200, damping: 16 }}
      href={waLink(compose("Hello", [`Namaste ${site.designer} ji, I found you through your website.`]))}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-mehendi text-khadi shadow-[0_10px_30px_-10px_rgb(23_21_28/.6)] transition-colors hover:bg-sindoor md:bottom-8 md:right-8"
    >
      <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-mehendi/60 [inset:-6px]" />
      <WaIcon className="h-6 w-6" />
    </motion.a>
  );
}
