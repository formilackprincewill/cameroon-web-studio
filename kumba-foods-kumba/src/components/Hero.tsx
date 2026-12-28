import { ArrowRight, CheckCircle2, Globe2, MapPin, Truck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E5DEC9] bg-[#102A1F]">
      {/* Background Editorial Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Fresh Cameroonian agro-food harvest, red palm oil, spices, and wholesale provisions in Kumba"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102A1F]/95 via-[#1B4332]/85 to-[#102A1F]/60" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#1B4332]/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#FEF3C7] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>Kumba, Meme Division · South West Region, Cameroon</span>
            </div>

            <h1 className="font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[#FAF8F3] sm:text-5xl lg:text-6xl">
              From Meme&rsquo;s Fertile Harvest to Your Family Table.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E6F0EB]/90 sm:text-lg">
              <strong>Kumba Foods &amp; Services Ltd</strong> supplies
              sand-free coastal crayfish, first-press red palm oil, wholesale
              provisions, and curated diaspora family food hampers—sorted with
              strict hygiene and dispatched reliably across{" "}
              <span className="font-medium text-[#FEF3C7]">
                Kumba, Buea, Limbe, and Douala
              </span>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all hover:bg-[#B45309]"
              >
                Explore Provisions &amp; Order
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#tracker"
                className="inline-flex items-center gap-2 rounded-xl border border-[#FAF8F3]/30 bg-[#FAF8F3]/10 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] backdrop-blur-sm transition-colors hover:bg-[#FAF8F3]/20"
              >
                Track Existing Order
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#FAF8F3]/15 pt-8 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                <div>
                  <p className="text-sm font-semibold text-[#FAF8F3]">
                    Verified Weight &amp; Grade
                  </p>
                  <p className="text-xs text-[#E6F0EB]/75">
                    Clean, hand-sorted agro produce
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                <div>
                  <p className="text-sm font-semibold text-[#FAF8F3]">
                    Regional Dispatch
                  </p>
                  <p className="text-xs text-[#E6F0EB]/75">
                    Kumba, Buea, Limbe &amp; Douala
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                <div>
                  <p className="text-sm font-semibold text-[#FAF8F3]">
                    Diaspora Care Boxes
                  </p>
                  <p className="text-xs text-[#E6F0EB]/75">
                    Delivered with WhatsApp photo proof
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="rounded-2xl border border-[#FAF8F3]/15 bg-[#FAF8F3]/10 p-6 text-[#FAF8F3] backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
                Today&rsquo;s Warehouse Dispatch
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-semibold">
                Direct Supply Corridors
              </h2>
              <p className="mt-2 text-sm text-[#E6F0EB]/85">
                Every order receives a live tracking code (
                <span className="font-mono text-[#FEF3C7]">KFS-2026-XXXX</span>)
                so households and diaspora senders can monitor packing and
                dispatch in real time.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    route: "Kumba Town & Fiango",
                    timing: "Same-day pickup or doorstep delivery",
                    fee: "0 – 1,500 XAF",
                  },
                  {
                    route: "Buea / Limbe / Mutengene",
                    timing: "Next-day regional dispatch",
                    fee: "4,000 XAF",
                  },
                  {
                    route: "Douala Supply Corridor",
                    timing: "24–48 hr scheduled delivery",
                    fee: "5,500 XAF",
                  },
                ].map((corridor) => (
                  <div
                    key={corridor.route}
                    className="flex items-center justify-between rounded-xl border border-[#FAF8F3]/15 bg-[#102A1F]/60 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#FAF8F3]">
                        {corridor.route}
                      </p>
                      <p className="text-xs text-[#E6F0EB]/70">
                        {corridor.timing}
                      </p>
                    </div>
                    <span className="rounded-md bg-[#D97706]/20 px-2.5 py-1 text-xs font-semibold text-[#FEF3C7]">
                      {corridor.fee}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
