import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export default function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite prendre un rendez-vous ou obtenir un renseignement.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter le Cabinet Dentaire d'Etoa-Meki sur WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-900/25 transition hover:-translate-y-0.5 hover:bg-[#0B7C72]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Cabinet</span>
    </a>
  );
}
