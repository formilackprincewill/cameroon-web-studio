import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink, BUSINESS_NAME } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME}! I would like to place an order or reserve a garden table in Kumba Town.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Garden Park Restaurant on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1A3B2B] px-5 py-3.5 text-sm font-semibold text-[#FAF8F3] shadow-xl shadow-[#11281D]/30 ring-2 ring-[#C67A2E]/50 transition-all hover:scale-105 hover:bg-[#11281D]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp Orders</span>
    </a>
  );
}
