import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/inventory";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} Buea! I'm browsing your website and would like to ask about a vehicle.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Miky Auto on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-2xl shadow-emerald-950/40 ring-2 ring-white/20 transition hover:scale-105 hover:bg-[#15803D]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Sales</span>
    </a>
  );
}
