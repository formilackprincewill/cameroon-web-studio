'use client';

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/supabase';

interface FloatingWhatsAppProps {
  label: string;
  prefill: string;
}

export function FloatingWhatsApp({ label, prefill }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildWhatsAppLink(prefill)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-[#A8834B]/70 bg-[#141413] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F9F8F5] shadow-[0_18px_40px_-15px_rgba(20,20,19,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A8834B]"
    >
      <MessageCircle className="h-4 w-4 text-[#A8834B] transition-colors group-hover:text-white" />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
