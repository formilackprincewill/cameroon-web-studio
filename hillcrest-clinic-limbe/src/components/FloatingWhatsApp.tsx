import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/clinic-data";

export function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    "Hello Hillcrest Group Clinic Limbe, I would like to inquire about an appointment or medical service."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Hillcrest Group Clinic Reception"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#059669] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-950/25 transition hover:scale-[1.02] hover:bg-[#047857]"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp Triage Desk</span>
    </a>
  );
}
