"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/fleet";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME}, I would like to inquire about renting a vehicle or booking a Douala Airport transfer from Buea.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ZeeGo Transport & Rentals on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#059669] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-[#059669]/35 transition hover:-translate-y-0.5 hover:bg-[#047857]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Dispatch</span>
    </a>
  );
}
