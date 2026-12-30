import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    "Bonsoir Crystal Lounge Bastos ! Je souhaite réserver une table VIP ou obtenir des renseignements."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter Crystal Lounge Bastos sur WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#0D1324]/95 px-4 py-3 text-xs font-bold text-white shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl transition hover:scale-105 hover:border-[#D4AF37] hover:bg-[#131C36]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
