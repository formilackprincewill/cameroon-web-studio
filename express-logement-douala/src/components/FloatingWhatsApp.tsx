"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite connaître vos disponibilités à Douala (Bali / Bonapriso / Akwa).`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Express Logement Cameroun sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#0F6E56] px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-[#0F172A]/25 transition-all hover:scale-105 hover:bg-[#0C5A46] sm:px-5"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
