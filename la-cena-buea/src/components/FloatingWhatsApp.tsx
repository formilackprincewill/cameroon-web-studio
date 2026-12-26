import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppUrl } from "@/lib/menu";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hello ${BUSINESS_NAME}! I would like to reserve a table or place a takeaway order.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with LA CENA on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#D4A359]/40 bg-[#161113]/95 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] shadow-2xl shadow-black/60 backdrop-blur-md transition-all hover:scale-105 hover:border-[#D4A359] hover:bg-[#1E1619]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
