import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    "Bonjour Hotel Zetta Douala ! Je souhaite réserver une chambre ou obtenir un renseignement."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter l'Hotel Zetta Douala sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C59B5F]/50 bg-[#111827] px-4 py-3 text-xs font-semibold text-[#FAF8F4] shadow-xl shadow-[#111827]/30 transition-all hover:-translate-y-0.5 hover:bg-[#C59B5F] hover:text-[#111827]"
    >
      <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
      <span className="hidden sm:inline">WhatsApp Réception</span>
    </a>
  );
}
