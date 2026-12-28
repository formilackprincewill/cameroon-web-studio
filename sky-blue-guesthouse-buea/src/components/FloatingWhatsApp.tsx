import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} Reception, I would like to inquire about room availability in Buea.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sky Blue Guest House on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1E40AF] px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-[#1E40AF]/30 ring-1 ring-white/20 transition-all hover:scale-105 hover:bg-[#152D7A]"
    >
      <MessageCircle className="h-4 w-4 text-[#38BDF8]" />
      <span className="hidden sm:inline">WhatsApp Reception</span>
    </a>
  );
}
