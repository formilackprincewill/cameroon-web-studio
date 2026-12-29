import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        "Bonjour The Seven Restaurant & Lounge ! Je souhaite réserver une table ou un carré VIP."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter The Seven sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#131118]/90 px-4 py-3 text-xs font-semibold text-[#FAF8F5] shadow-2xl shadow-black/60 backdrop-blur-md transition-all hover:scale-105 hover:border-[#D4AF37] hover:bg-[#1A1722]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
