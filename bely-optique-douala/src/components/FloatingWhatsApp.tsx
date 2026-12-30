"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppLink(
    "Bonjour Bely Optique Médicale (BOM) ! Je souhaite des renseignements sur un examen de la vue ou des lunettes."
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec Bely Optique Médicale sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-obsidian/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-xl"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp BOM</span>
    </a>
  );
}
