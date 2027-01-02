"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME} (Garoua), je souhaite vérifier la disponibilité d'un médicament ou transmettre une ordonnance.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Pharmacie Populaire Garoua sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#064E3B] px-4 py-3 text-sm font-semibold text-white shadow-xl ring-2 ring-[#C59B5F]/60 transition hover:-translate-y-0.5 hover:bg-[#0D9488]"
    >
      <MessageCircle className="h-5 w-5 text-[#C59B5F]" />
      <span className="hidden sm:inline">WhatsApp Officine</span>
    </a>
  );
}
