import { ArrowRight, Clock, Flower2, MapPin, ShieldCheck } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, buildWhatsAppLink } from "@/lib/catalog";

export function Hero() {
  const conciergeLink = buildWhatsAppLink(
    "Hello Kays Beauty Spa! I would like to inquire about booking a spa session in Checkpoint Molyko, Buea."
  );

  return (
    <section className="relative overflow-hidden bg-[#2E1A23] text-[#FDF9F7]">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Kays Beauty Spa serene luxury wellness sanctuary in Checkpoint Molyko, Buea"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E1A23]/92 via-[#2E1A23]/70 to-[#2E1A23]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A23]/85 via-transparent to-[#2E1A23]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E3B5A8]/35 bg-[#2E1A23]/60 px-4 py-1.5 text-xs font-medium tracking-wider text-[#F4D9D0] backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#C58B7B]" />
            <span>Checkpoint Molyko · Buea, Cameroon</span>
          </div>

          <h1 className="font-editorial mt-6 text-5xl font-medium leading-[1.06] tracking-tight text-[#FDF9F7] sm:text-6xl lg:text-7xl">
            Buea&apos;s Serene Sanctuary of{" "}
            <span className="italic text-[#E8BEB2]">Radiance &amp; Calm</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5EAE6]/90 sm:text-lg">
            Step away from the rhythm of Molyko into rose-scented stillness.
            From botanical glow facials and warm shea massages to luxury
            manicures, hair artistry, and private bridal suites — every ritual
            is unhurried and bespoke.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#book-appointment"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C58B7B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E1A23] shadow-lg transition-all hover:bg-[#D7A293]"
            >
              <span>Book Your Ritual</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#spa-menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#FDF9F7]/30 bg-[#FDF9F7]/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDF9F7] backdrop-blur-sm transition-colors hover:bg-[#FDF9F7]/20"
            >
              Explore Spa Menu
            </a>
            <a
              href={conciergeLink}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium tracking-wide text-[#E8BEB2] underline decoration-[#C58B7B]/60 underline-offset-4 transition-colors hover:text-[#FDF9F7]"
            >
              WhatsApp {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#FDF9F7]/15 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Flower2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C58B7B]" />
              <div>
                <p className="text-sm font-semibold text-[#FDF9F7]">
                  Botanical Skincare
                </p>
                <p className="text-xs text-[#F5EAE6]/75">
                  Gentle clinical actives &amp; warm organic shea
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#9BC2AE]" />
              <div>
                <p className="text-sm font-semibold text-[#FDF9F7]">
                  Private Suites &amp; Lounge
                </p>
                <p className="text-xs text-[#F5EAE6]/75">
                  Calm solo, couples &amp; bridal glam rooms
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C58B7B]" />
              <div>
                <p className="text-sm font-semibold text-[#FDF9F7]">
                  Open 7 Days a Week
                </p>
                <p className="text-xs text-[#F5EAE6]/75">
                  Mon–Sat 8:30–20:00 · Sun 11:00–19:00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
