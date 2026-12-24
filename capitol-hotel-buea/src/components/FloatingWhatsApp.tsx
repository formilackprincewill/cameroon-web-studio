"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    "Hello Capitol Hotel Residence (Clerks Quarters, Buea), I would like to inquire about rooms, dining, or the banquet hall."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Capitol Hotel Residence on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-forest px-4 py-3 text-sm font-semibold text-ivory shadow-xl transition hover:-translate-y-0.5 hover:bg-mahogany"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-mahogany">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden pr-1 sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
