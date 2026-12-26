import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        "Bonjour Le Glacier Moderne (LGM) ! Je souhaite passer une commande ou réserver une table à Douala."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Le Glacier Moderne sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#B83B5E] px-4 py-3 text-xs font-semibold text-[#FDFBF7] shadow-xl shadow-[#2C1A12]/25 transition-transform hover:scale-105 hover:bg-[#942A48]"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp LGM</span>
    </a>
  );
}
