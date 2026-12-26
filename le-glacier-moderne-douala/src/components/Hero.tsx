import { ArrowRight, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { PRIMARY_PHONE, SECONDARY_PHONE } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#2C1A12] text-[#FDFBF7]">
      {/* Full-bleed hero image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Coupes glacées artisanales et pâtisseries françaises au Glacier Moderne à Douala"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C1A12]/95 via-[#2C1A12]/78 to-[#2C1A12]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12] via-transparent to-[#2C1A12]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4A359]/45 bg-[#2C1A12]/70 px-4 py-1.5 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" />
            <span className="text-xs font-medium tracking-[0.18em] text-[#F6EFE6] uppercase">
              Maison de Glaces, Pâtisserie & Café · Douala
            </span>
          </div>

          <h1 className="font-editorial text-4xl font-semibold leading-[1.06] tracking-tight text-[#FDFBF7] sm:text-6xl lg:text-[4.25rem]">
            L&apos;Art Parisien de la Glace,{" "}
            <span className="italic text-[#D4A359]">au Cœur de Douala.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F6EFE6]/85 sm:text-lg">
            Glaces artisanales turbinées chaque matin, gâteaux glacés sur mesure,
            crêpes flambées et cafés de spécialité. Retrouvez le savoir-faire de{" "}
            <strong className="font-semibold text-[#FDFBF7]">
              Le Glacier Moderne
            </strong>{" "}
            dans nos trois salons : Akwa, Bonapriso et Bonamoussadi.
          </p>

          {/* 3 Branch Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {["Akwa", "Bonapriso", "Bonamoussadi"].map((branch) => (
              <a
                key={branch}
                href="#nos-salons"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FDFBF7]/20 bg-[#FDFBF7]/10 px-3.5 py-1.5 text-xs font-medium text-[#FDFBF7] backdrop-blur-sm transition-colors hover:border-[#D4A359] hover:bg-[#D4A359]/20"
              >
                <MapPin className="h-3 w-3 text-[#D4A359]" />
                {branch}
              </a>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#la-carte"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#B83B5E] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FDFBF7] shadow-lg shadow-[#B83B5E]/25 transition-all hover:bg-[#942A48] hover:translate-y-[-1px]"
            >
              Découvrir la Carte & Commander
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#commander"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A359]/60 bg-[#2C1A12]/50 px-6 py-3.5 text-sm font-semibold text-[#FDFBF7] backdrop-blur-sm transition-colors hover:bg-[#D4A359]/20"
            >
              Réserver une Table
            </a>
          </div>
        </div>

        {/* Bottom Info Strip */}
        <div className="mt-14 grid gap-4 rounded-2xl border border-[#FDFBF7]/15 bg-[#2C1A12]/75 p-5 backdrop-blur-md sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4A359]/15 text-[#D4A359]">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#D4A359] uppercase">
                Ouvert 7j/7
              </p>
              <p className="mt-0.5 text-sm text-[#FDFBF7]">
                08h00 – 23h30 selon le salon
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B83B5E]/20 text-[#F4A5BA]">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#D4A359] uppercase">
                3 Salons à Douala
              </p>
              <p className="mt-0.5 text-sm text-[#FDFBF7]">
                Akwa · Bonapriso · Bonamoussadi
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4A359]/15 text-[#D4A359]">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#D4A359] uppercase">
                Commandes & WhatsApp
              </p>
              <p className="mt-0.5 text-sm text-[#FDFBF7]">
                {PRIMARY_PHONE} · {SECONDARY_PHONE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
