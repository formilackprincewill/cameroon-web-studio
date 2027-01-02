import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/hotel-data";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Bonjour Bengo Hotel Ebolowa, je souhaite réserver ou poser une question."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Bengo Hotel sur WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-pine px-4 py-3 text-sm font-medium text-cream shadow-xl shadow-pine/30 transition duration-200 hover:-translate-y-0.5 hover:bg-pine-light hover:shadow-2xl"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden pr-1 text-xs font-semibold tracking-wider uppercase sm:inline">
        WhatsApp 24h/24
      </span>
    </a>
  );
}
