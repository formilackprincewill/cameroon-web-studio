import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        "Hello Platinum Snack Bar & VIP Lounge! I'd like to book a VIP booth or place a charcoal grill order."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Platinum VIP Host on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#EAB308] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#090B10] shadow-xl transition hover:scale-105 hover:bg-[#FACC15] gold-glow"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">VIP Host</span>
    </a>
  );
}
