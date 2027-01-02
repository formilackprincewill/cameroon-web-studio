"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    "Bonjour Clinique Riverside Medical Center (Bonamoussadi), je souhaite prendre rendez-vous ou contacter les urgences."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter la Clinique Riverside Medical Center sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-xl ring-4 ring-emerald-600/20 transition hover:scale-105 hover:bg-emerald-700"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp 24h/24</span>
    </a>
  );
}
