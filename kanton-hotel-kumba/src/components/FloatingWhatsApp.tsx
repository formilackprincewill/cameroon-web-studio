import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/hotel";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppLink(
    "Hello Kanton Hotel (K-Town Hotel)! I would like to inquire about rooms and availability in Kumba."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kanton Hotel on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C59B5F]/50 bg-[#14213D] px-4 py-3 text-xs font-semibold tracking-wide text-[#F9F7F3] shadow-xl transition-all hover:scale-105 hover:bg-[#0D1629]"
    >
      <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
      <span className="hidden sm:inline">WhatsApp Front Desk</span>
    </a>
  );
}
