import { waLink } from "@/lib/whatsapp";

export function sendEnquiry(type: string, payload: Record<string, unknown>, message: string) {
  const url = waLink(message);
  try {
    fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type, payload, message }), keepalive: true }).catch(() => {});
  } catch {}
  const win = window.open(url, "_blank", "noopener");
  if (!win) window.location.href = url;
  return url;
}

export const phoneOk = (p: string) => p.replace(/\D/g, "").length >= 10;
