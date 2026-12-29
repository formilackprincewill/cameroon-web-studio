import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/hotel";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite réserver ou poser une question sur vos chambres à Bonamoussadi.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Saint James Hôtel sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-royal px-4 py-3 text-xs font-semibold text-ivory shadow-xl shadow-royal/30 transition-all hover:scale-105 hover:bg-royal-soft"
    >
      <MessageCircle className="h-4 w-4 text-gold" />
      <span className="hidden sm:inline">Conciergerie WhatsApp</span>
    </a>
  );
}
