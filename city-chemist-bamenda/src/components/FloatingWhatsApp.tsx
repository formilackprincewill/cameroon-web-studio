"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, PHARMACY_INFO } from "@/lib/pharmacy-data";

export default function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello ${PHARMACY_INFO.fullName}, I would like to check medication availability or reserve a prescription for pickup at City Chemist Roundabout.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with City Chemist Pharmacy Bamenda on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#059669] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#064E3B]/25 ring-2 ring-white transition hover:-translate-y-0.5 hover:bg-[#064E3B]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Pharmacist</span>
    </a>
  );
}
