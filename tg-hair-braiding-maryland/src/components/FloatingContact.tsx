"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingContact() {
  const href = buildWhatsAppLink(
    "Hi TG Hair Braiding! I'd love to check braiding availability in Silver Spring."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message TG Hair Braiding on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#3D6B59] px-4 py-3 text-xs font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#2F5546]"
    >
      <MessageCircle className="h-4 w-4 text-[#E8D5B0]" />
      <span className="hidden sm:inline">Text / WhatsApp Studio</span>
    </a>
  );
}
