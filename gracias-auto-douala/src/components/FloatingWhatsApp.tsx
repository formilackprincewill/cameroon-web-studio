import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/fleet";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        "Bonjour Gracia's Auto Bonapriso, j'ai besoin d'une voiture ou d'un transfert Aéroport DLA."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Gracia's Auto sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C69C6D]/50 bg-[#161D2B]/95 px-4 py-3 text-xs font-semibold text-white shadow-2xl backdrop-blur-md transition hover:scale-[1.03] hover:border-[#C69C6D] hover:bg-[#1E2738]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
