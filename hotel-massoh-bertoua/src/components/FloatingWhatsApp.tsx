"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, HOTEL_INFO } from "@/lib/hotel-data";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Bonjour la réception de ${HOTEL_INFO.name}, je souhaite obtenir des informations pour un séjour à Bertoua.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Hotel Massoh sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1E4631] px-4 py-3 text-sm font-semibold text-[#FAF8F4] shadow-xl ring-2 ring-[#FAF8F4]/80 transition-all hover:scale-105 hover:bg-[#132238]"
    >
      <MessageCircle className="h-5 w-5 text-[#C59B5F]" />
      <span className="hidden sm:inline">WhatsApp Réception</span>
    </a>
  );
}
