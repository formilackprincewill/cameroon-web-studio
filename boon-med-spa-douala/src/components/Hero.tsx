import { ArrowRight, MapPin, Sparkles, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F5] pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pt-16">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#C99A86]/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#233D38]/8 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C99A86]/40 bg-white/80 px-4 py-1.5 text-xs font-medium text-[#233D38] shadow-xs">
            <Star className="h-3.5 w-3.5 fill-[#C99A86] text-[#C99A86]" />
            <span>4,4★ sur Google · Rue Tokoto, Bonapriso</span>
          </div>

          <h1 className="font-editorial mt-6 text-5xl font-medium leading-[1.05] tracking-tight text-[#1F1C1A] sm:text-6xl lg:text-[64px]">
            L&apos;art de la{" "}
            <span className="italic text-[#233D38]">dermatologie esthétique</span>{" "}
            &amp; du calme absolu.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B625C] sm:text-lg">
            Niché sur la Rue Tokoto au cœur de Bonapriso à Douala,{" "}
            <strong className="font-medium text-[#1F1C1A]">BOON Med Spa</strong>{" "}
            réunit médecine esthétique de pointe — HydraFacial, soins
            dermatologiques ciblés, laser &amp; remodelage corporel — et rituels
            spa d&apos;inspiration parisienne.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#reservation"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#233D38] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF8F5] shadow-md shadow-[#233D38]/15 transition-all hover:bg-[#182C28]"
            >
              Réserver une Séance
              <ArrowRight className="h-4 w-4 text-[#C99A86]" />
            </a>
            <a
              href="#carte-soins"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F1C1A]/20 bg-white/70 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#1F1C1A] transition-colors hover:border-[#233D38] hover:text-[#233D38]"
            >
              Découvrir la Carte
            </a>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-[#1F1C1A]/10 pt-7">
            <div>
              <p className="font-editorial text-3xl font-semibold text-[#233D38]">
                4,4★
              </p>
              <p className="mt-1 text-xs text-[#6B625C]">
                Note vérifiée Google à Bonapriso
              </p>
            </div>
            <div>
              <p className="font-editorial text-3xl font-semibold text-[#233D38]">
                100%
              </p>
              <p className="mt-1 text-xs text-[#6B625C]">
                Protocoles adaptés aux carnations riches
              </p>
            </div>
            <div>
              <p className="font-editorial text-3xl font-semibold text-[#233D38]">
                7j/7
              </p>
              <p className="mt-1 text-xs text-[#6B625C]">
                Sur rendez-vous &amp; suivi en ligne
              </p>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#1F1C1A]/10 bg-[#F2EDE6] shadow-2xl shadow-[#233D38]/10">
            <img
              src="/images/hero.jpg"
              alt="Sanctuaire BOON Med Spa à Bonapriso, Douala"
              className="h-[460px] w-full object-cover object-center sm:h-[560px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F1C1A]/55 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-[#FAF8F5]/92 p-4 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#233D38] text-[#C99A86]">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#233D38]">
                      Sanctuaire Rue Tokoto
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-[#6B625C]">
                      <MapPin className="h-3.5 w-3.5 text-[#C99A86]" />
                      Bonapriso, Douala · Cameroun
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#C99A86]/20 px-3 py-1 text-[11px] font-medium text-[#1F1C1A]">
                  HydraFacial · Laser · Spa
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
