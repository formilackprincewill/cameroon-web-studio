"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    "Hello Kays Beauty Spa! I have a question about your treatments in Checkpoint Molyko, Buea."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Kays Beauty Spa on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#5B7B6B] px-4 py-3 text-xs font-semibold tracking-wide text-[#FDF9F7] shadow-lg transition-all hover:scale-105 hover:bg-[#496658]"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
