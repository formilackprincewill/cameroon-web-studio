import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite prendre rendez-vous à Bonapriso.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter BOON Med Spa sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C99A86]/40 bg-[#233D38] px-4 py-3 text-xs font-medium text-[#FAF8F5] shadow-xl shadow-[#1F1C1A]/20 transition-all hover:scale-105 hover:bg-[#182C28]"
    >
      <MessageCircle className="h-4 w-4 text-[#C99A86]" />
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
