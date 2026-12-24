"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, OPTIC_INFO } from "@/lib/optic-data";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello ${OPTIC_INFO.name} (Malingo Street, Molyko), I would like to inquire about an eye exam or prescription eyewear.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Midas Touch Optic Center on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C4933F]/40 bg-[#101D2C] px-4 py-3 text-xs font-semibold text-[#FAFBFD] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#16697A] sm:px-5"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </span>
      <MessageCircle className="h-4 w-4 text-[#C4933F]" />
      <span className="hidden sm:inline">WhatsApp Optician</span>
    </a>
  );
}
