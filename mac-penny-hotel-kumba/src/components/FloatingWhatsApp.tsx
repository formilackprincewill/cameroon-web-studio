"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppGeneralUrl } from "@/lib/rooms";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppGeneralUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mac Penny Hotel Front Desk on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-forest px-4 py-3 text-xs font-semibold text-alabaster shadow-2xl transition-all hover:-translate-y-0.5 hover:bg-forest-light focus:outline-none focus:ring-2 focus:ring-gold"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-light opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-light" />
      </span>
      <MessageCircle className="h-4 w-4 text-gold-light" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
