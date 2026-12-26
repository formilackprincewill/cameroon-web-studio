"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} (Bai Bikom, Fiango), I need quick help with a prescription or medicine check.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Pharmacie Fiango on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#15803D]"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Ask Pharmacist</span>
    </a>
  );
}
