import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        `Hello ${BUSINESS_NAME}, I am visiting your website and would like to inquire about properties or car rentals in Buea.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with iCreate Properties & Car Rentals on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#047857] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#047857]/30 transition hover:scale-[1.03] hover:bg-[#065F46]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Desk</span>
    </a>
  );
}
