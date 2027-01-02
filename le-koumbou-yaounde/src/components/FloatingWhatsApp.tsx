import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    "Bonjour Le Koumbou (Odza, Allée en Bambou) ! Je souhaite réserver une table ou commander des grillades."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Le Koumbou sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#FAF7F2]/20 bg-[#1B8A4B] px-4 py-3 text-sm font-semibold text-white shadow-2xl shadow-black/50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#177841] sm:px-5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Odza</span>
    </a>
  );
}
