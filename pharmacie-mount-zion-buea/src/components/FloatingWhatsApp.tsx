import { MessageCircle } from "lucide-react";
import { BUSINESS_NAME, buildWhatsAppLink } from "@/lib/catalog";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} (Opposite Eta Palace Hotel, Molyko, Buea). I would like to check medication availability or speak with a pharmacist.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Pharmacie Mount Zion on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#065F46] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-950/30 ring-2 ring-white transition hover:scale-[1.02] hover:bg-[#044432]"
    >
      <MessageCircle className="h-5 w-5 text-[#10B981]" />
      <span className="hidden sm:inline">WhatsApp Pharmacist</span>
    </a>
  );
}
