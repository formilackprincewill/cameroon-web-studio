"use client";

import { MessageCircle } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function FloatingWhatsApp() {
  const defaultText = encodeURIComponent(
    "Bonjour Hôtel Martino Bertoua, je souhaite obtenir des informations pour une réservation."
  );

  return (
    <a
      href={`${HOTEL_INFO.whatsappUrl}?text=${defaultText}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter l'Hôtel Martino sur WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-emerald-deep px-4 py-3 text-sm font-semibold text-cream shadow-lg shadow-emerald-deep/25 transition-all hover:-translate-y-0.5 hover:bg-emerald-forest"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-emerald-deep">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp Réception</span>
    </a>
  );
}
