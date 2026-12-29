import { ArrowRight, CheckCircle2, MapPin, Sparkles, Wifi, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-royal text-ivory">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Façade et ambiance élégante du Saint James Hôtel Bonamoussadi à Douala"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-royal via-royal/85 to-royal/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-royal via-transparent to-royal/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8 lg:pb-32 lg:pt-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-royal/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            Rue de la Joie · Bonamoussadi, Douala
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
            L&apos;élégance discrète d&apos;un boutique hôtel au cœur de{" "}
            <span className="italic text-gold-light">Bonamoussadi</span>.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            Entre raffinement parisien et hospitalité camerounaise, le{" "}
            <strong className="font-medium text-ivory">
              Saint James Hôtel Bonamoussadi
            </strong>{" "}
            vous accueille pour vos séjours d&apos;affaires et moments de détente
            sur la célèbre Rue de la Joie. Chambres &amp; suites feutrées,
            Lounge Bar, énergie continue 24h/24 et fibre optique haut débit.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#reserver"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-royal shadow-lg shadow-black/25 transition-all hover:bg-gold-light"
            >
              Réserver en direct (0% commission)
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#chambres"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 bg-ivory/5 px-7 py-3.5 text-sm font-medium text-ivory backdrop-blur-sm transition-colors hover:border-gold/70 hover:bg-ivory/10"
            >
              Découvrir nos chambres &amp; suites
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-gold/25 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Zap className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-semibold text-ivory">
                  Électricité 24h/24
                </p>
                <p className="text-xs text-ivory/70">
                  Groupe électrogène silencieux &amp; climatisation continue
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Wifi className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-semibold text-ivory">
                  Fibre Optique Pro
                </p>
                <p className="text-xs text-ivory/70">
                  Wi-Fi haut débit dédié aux visioconférences
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-sm font-semibold text-ivory">
                  Tarif Direct Garanti
                </p>
                <p className="text-xs text-ivory/70">
                  Confirmation rapide sans frais d&apos;intermédiaire
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-gold/20 bg-royal-soft/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 text-xs text-ivory/80 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Check-in dès 14h00 · Check-out 12h00 · Réception &amp; Sécurité 24h/24
          </span>
          <span className="font-medium text-gold-light">
            À partir de 35 000 FCFA / nuit · Paiement sur place ou Mobile Money
          </span>
        </div>
      </div>
    </section>
  );
}
