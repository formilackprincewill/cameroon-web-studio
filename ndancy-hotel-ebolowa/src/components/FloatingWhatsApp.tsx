"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/hotel-data";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    "Bonjour la réception de Ndancy Hotel — Ebolowa, je souhaite réserver une chambre ou obtenir un renseignement."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Ndancy Hotel sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#C59B5F]/50 bg-[#0D2620] px-4 py-3 text-xs font-semibold text-[#FAF9F6] shadow-xl shadow-[#0D2620]/30 transition-transform duration-200 hover:scale-105 hover:bg-[#163A31]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C59B5F] text-[#0D2620]">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp Réception</span>
    </a>
  );
}
