import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/hotel";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        "Hello Shamrock Hotel Kumba! I would like assistance with a room reservation."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shamrock Hotel on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-shamrock px-4 py-3 text-xs font-semibold text-ivory shadow-xl transition-transform hover:scale-105 hover:bg-shamrock-deep"
    >
      <MessageCircle className="h-4 w-4 text-gold-light" />
      <span className="hidden sm:inline">WhatsApp Front Desk</span>
    </a>
  );
}
