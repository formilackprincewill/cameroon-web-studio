"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink, BUSINESS_INFO } from "@/lib/catalog";

export default function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Hello ${BUSINESS_INFO.name} (Molyko, Buea), I would like to inquire about an appointment.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BUSINESS_INFO.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#EEDFD7]/60 bg-[#1E1716] px-4 py-3 text-xs font-semibold tracking-wide text-[#FAF6F2] shadow-xl shadow-[#1E1716]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#B87A56]"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EEDFD7] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#EEDFD7]" />
      </span>
      <MessageCircle className="h-4 w-4 text-[#EEDFD7]" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
