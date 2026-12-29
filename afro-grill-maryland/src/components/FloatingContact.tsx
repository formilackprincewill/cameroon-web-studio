"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export default function FloatingContact() {
  const whatsappUrl = buildWhatsAppLink(
    "Hello Afro Grill Laurel! I would like to ask about today's menu or DMV event catering."
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Afro Grill on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-[#D99B38]/40 bg-[#120E0C] px-4 py-3 text-xs font-semibold text-[#FAF7F2] shadow-xl transition-all hover:scale-105 hover:border-[#D99B38] hover:bg-[#1C1512]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C85A28] text-white">
        <MessageCircle className="h-3.5 w-3.5" />
      </span>
      <span className="hidden sm:inline">WhatsApp / Text Us</span>
    </a>
  );
}
