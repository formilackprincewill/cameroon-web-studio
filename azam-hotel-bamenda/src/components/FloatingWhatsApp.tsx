"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, HOTEL_INFO } from "@/lib/hotel-data";

export default function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello ${HOTEL_INFO.name} Reception, I would like to inquire about room availability in Bamenda.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Azam Hotel Bamenda on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-emerald-deep px-4 py-3 text-sm font-semibold text-ivory shadow-xl shadow-emerald-deep/25 transition hover:-translate-y-0.5 hover:bg-emerald-mid"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-emerald-deep">
        <MessageCircle className="h-4 w-4 fill-current" />
      </span>
      <span className="hidden sm:inline">WhatsApp Reception</span>
    </a>
  );
}
