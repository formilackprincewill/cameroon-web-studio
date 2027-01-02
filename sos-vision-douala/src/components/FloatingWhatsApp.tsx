"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_SHORT_NAME, buildWhatsAppLink } from "@/lib/catalog";

export default function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Bonjour ${BUSINESS_SHORT_NAME} Bonamoussadi, je souhaite obtenir un conseil optique ou prendre rendez-vous.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter SOS Vision sur WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#16A34A]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Opticiens</span>
    </a>
  );
}
