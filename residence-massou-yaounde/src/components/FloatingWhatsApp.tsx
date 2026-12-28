import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite obtenir des renseignements pour un séjour à Bastos-Golf, Yaoundé.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter la conciergerie sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C5A059]/60 bg-[#0D2E26] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F3] shadow-xl transition-all hover:scale-105 hover:bg-[#164438]"
    >
      <MessageCircle className="h-4 w-4 text-[#C5A059]" />
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
