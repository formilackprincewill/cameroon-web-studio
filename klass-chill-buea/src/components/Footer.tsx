import Link from "next/link";
import { Flame, MessageCircle, Star } from "lucide-react";
import { LOUNGE_PROFILE, buildWhatsAppLink } from "@/lib/catalog";

export default function Footer() {
  return (
    <>
      <footer className="border-t border-[#F6F3EC]/10 bg-[#0C130F] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9933C]/40 bg-[#1C3D2E]/80 text-[#D9933C]">
                <Flame className="h-5 w-5" />
              </span>
              <div>
                <p className="font-editorial text-xl font-semibold text-[#F6F3EC]">
                  {LOUNGE_PROFILE.name}
                </p>
                <p className="text-xs text-[#C9C3B6]">
                  Untarred Malingo Street, Molyko, Buea, Cameroon
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#C9C3B6]">
              <span className="inline-flex items-center gap-1 text-[#D9933C] font-semibold">
                <Star className="h-3.5 w-3.5 fill-[#D9933C]" />
                {LOUNGE_PROFILE.ratingRange} Buea Favorite
              </span>
              <a
                href={`https://wa.me/${LOUNGE_PROFILE.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D9933C]"
              >
                WhatsApp: {LOUNGE_PROFILE.whatsappDisplay}
              </a>
              <a
                href={`tel:+${LOUNGE_PROFILE.altPhoneRaw}`}
                className="hover:text-[#D9933C]"
              >
                Alt: {LOUNGE_PROFILE.altPhoneDisplay}
              </a>
              <Link href="/admin" className="text-[#E7AE62] hover:underline">
                Lounge Admin Portal
              </Link>
            </div>
          </div>

          <div className="mt-8 border-t border-[#F6F3EC]/8 pt-6 text-center text-xs text-[#C9C3B6]/70">
            © {new Date().getFullYear()} {LOUNGE_PROFILE.name} Buea. Charcoal
            Grills · Craft Cocktails · VR Gaming &amp; Weekend Karaoke.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={buildWhatsAppLink(
          "Hello Klass Chill (Malingo Street, Molyko, Buea)! I'd like to reserve a table or place a grill order."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Klass Chill on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-[#0B1D13] shadow-2xl transition hover:scale-105 hover:brightness-110 sm:px-5"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Klass Chill</span>
      </a>
    </>
  );
}
