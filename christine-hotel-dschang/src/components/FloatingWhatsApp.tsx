"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppUrl } from "@/lib/hotel-data";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Bonjour ${BUSINESS_NAME}, je souhaite obtenir des informations pour un séjour à Dschang.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec Christine Hôtel Dschang sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-[#0E182E] font-semibold pl-4 pr-5 py-3 shadow-2xl transition-transform hover:scale-105 border-2 border-white/80"
    >
      <MessageCircle className="h-5 w-5 fill-current" />
      <span className="text-xs sm:text-sm tracking-wide">WhatsApp 24h/24</span>
    </a>
  );
}
