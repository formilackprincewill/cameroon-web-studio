import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME} (Bastos, Yaoundé), je souhaite réserver une table ou obtenir un renseignement.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter The Famous sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/55 bg-[#0E0C0B]/95 px-4 py-3 text-xs font-semibold text-[#FAF7F2] shadow-2xl shadow-black/70 backdrop-blur-md transition-transform hover:scale-105 hover:border-[#D4AF37]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4AF37] text-[#0E0C0B]">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
