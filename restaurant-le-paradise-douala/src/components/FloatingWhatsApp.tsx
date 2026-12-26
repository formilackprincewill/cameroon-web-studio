"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    "Bonjour Restaurant Le Paradise (Bonapriso), je souhaite réserver une table ou obtenir un renseignement."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter le Restaurant Le Paradise sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C89B3C]/50 bg-[#102A24] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] shadow-xl transition-all hover:scale-105 hover:bg-[#183D35]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp Conciergerie</span>
    </a>
  );
}
