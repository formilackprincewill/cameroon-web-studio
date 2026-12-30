import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function WhatsAppFloat() {
  const href = buildWhatsAppLink(
    "Hello Victoria Guest House Hotel in Limbe! I would like to inquire about room availability."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Victoria Guest House Hotel on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1B5E4A] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] shadow-xl ring-2 ring-[#FAF7F2]/80 transition-all hover:scale-105 hover:bg-[#0F2537]"
    >
      <MessageCircle className="h-4 w-4 text-[#DFB16D]" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
