import { ArrowRight, Flame, MapPin, Music2, Sparkles, Wine } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, buildWhatsAppLink } from "@/lib/catalog";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Platinum Snack Bar & VIP Lounge interior with ambient lighting and VIP booths"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090B10]/80 via-[#090B10]/70 to-[#090B10]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090B10] via-[#090B10]/65 to-transparent" />
        <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#EAB308]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/35 bg-[#131722]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#EAB308]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#EAB308]" />
            Open Nightly · 4:00 PM – 4:00 AM · Kumba
          </div>

          <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Where Kumba Nights{" "}
            <span className="platinum-sheen">Turn Platinum.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Velvet VIP booths, sparkler bottle parades, live-fire charcoal grills,
            and resident DJs spinning Afrobeats, Amapiano &amp; Makossa until dawn
            on <span className="font-semibold text-white">Sata / Tavern Street</span>.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#EAB308] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#090B10] transition hover:bg-[#FACC15] gold-glow"
            >
              Book VIP Booth or Grill
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={buildWhatsAppLink(
                "Hello Platinum Snack Bar & VIP Lounge! I would like to reserve a VIP table tonight on Sata / Tavern Street."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#131722]/85 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#EAB308]/60 hover:bg-[#181E2C]"
            >
              WhatsApp VIP Host · {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="platinum-glass rounded-2xl p-4">
              <div className="flex items-center gap-2.5 text-[#EAB308]">
                <Wine className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  VIP Bottle Service
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                Hennessy, Moët, Belaire &amp; Black Label delivered with sparklers &amp;
                dedicated booth hosts.
              </p>
            </div>

            <div className="platinum-glass rounded-2xl p-4">
              <div className="flex items-center gap-2.5 text-[#EAB308]">
                <Flame className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  Live Charcoal Grill
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                Whole braised Atlantic bar, suya platters, peppered pork &amp; midnight
                goat pepper soup.
              </p>
            </div>

            <div className="platinum-glass rounded-2xl p-4">
              <div className="flex items-center gap-2.5 text-[#EAB308]">
                <Music2 className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  Late-Night Sound
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                Curated DJ sets, birthday shout-outs &amp; plush private sections on
                Sata / Tavern Street.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
              Sata / Tavern Street, Kumba, South West Region
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#EAB308]" />
              Instant Online Confirmation &amp; Live Reference Tracking
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
