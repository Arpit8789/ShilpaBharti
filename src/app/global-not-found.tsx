import type { Metadata } from "next";
import { Anek_Devanagari, Rozha_One } from "next/font/google";
import { Lost } from "@/components/Lost";
import "./globals.css";

const rozha = Rozha_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--font-rozha" });
const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], variable: "--font-anek" });

export const metadata: Metadata = { title: "Page not found | Taanka" };

export default function GlobalNotFound() {
  return (
    <html lang="en-IN" className={`${rozha.variable} ${anek.variable}`}>
      <body><main><Lost /></main></body>
    </html>
  );
}
