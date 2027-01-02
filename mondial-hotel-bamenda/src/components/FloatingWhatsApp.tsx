"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, HOTEL_INFO } from "@/lib/hotel-data";

export default function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello ${HOTEL_INFO.fullName} Reception, I would like assistance with a room reservation.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mondial Hotel Bamenda on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#FAF9F6]/25 bg-[#0F6E56] px-4 py-3 text-xs font-semibold tracking-wide text-[#FAF9F6] shadow-xl transition-all hover:scale-105 hover:bg-[#0B5542]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Reception</span>
    </a>
  );
}
