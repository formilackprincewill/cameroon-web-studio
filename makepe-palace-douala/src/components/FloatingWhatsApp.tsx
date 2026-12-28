import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    "Bonjour Makepe Palace Hotel ! Je souhaite réserver une chambre ou obtenir un renseignement."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter Makepe Palace Hotel sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#081A31]/25 transition-transform duration-200 hover:scale-105 hover:bg-[#0b7e74]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Réception</span>
    </a>
  );
}
