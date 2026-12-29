"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME} (Mpalla, Kribi), je souhaite obtenir des informations pour un séjour.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter la Résidence Hôtelière TAZ sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#0B4F6C] px-4 py-3 text-xs font-semibold text-[#FAF8F4] shadow-xl shadow-[#072C3D]/30 ring-2 ring-[#D49A3A]/50 transition-all hover:scale-105 hover:bg-[#07384D]"
    >
      <MessageCircle className="h-4 w-4 text-[#D49A3A]" />
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
