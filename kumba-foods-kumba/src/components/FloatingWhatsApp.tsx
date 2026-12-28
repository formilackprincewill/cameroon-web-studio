import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        "Hello Kumba Foods & Services Ltd! I would like to order provisions or check delivery availability."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kumba Foods on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-4 py-3 text-sm font-semibold text-[#FAF8F3] shadow-lg shadow-black/20 ring-2 ring-[#F59E0B]/40 transition-transform hover:scale-105 hover:bg-[#102A1F]"
    >
      <MessageCircle className="h-5 w-5 text-[#F59E0B]" />
      <span className="hidden sm:inline">WhatsApp Order Desk</span>
    </a>
  );
}
