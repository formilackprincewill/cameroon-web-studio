"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} (BP 215)! I have a quick question for the pharmacist.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Central Pharmacy Kumba on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#15803D] px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-emerald-950/30 hover:bg-[#116630] transition-all hover:scale-[1.02]"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Ask a Pharmacist</span>
    </a>
  );
}
