import {
  Activity,
  ArrowRight,
  Baby,
  Clock,
  MapPin,
  Phone,
  Pill,
  ShieldCheck,
} from "lucide-react";
import CatalogAndOrderSection from "@/components/CatalogAndOrderSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import OrderTrackerSection from "@/components/OrderTrackerSection";
import StockInquiryAndLocationSection from "@/components/StockInquiryAndLocationSection";
import { PHARMACY_INFO } from "@/lib/pharmacy-data";

const CLINICAL_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Verified Genuine Medicines",
    description:
      "Direct sourcing from authorized pharmaceutical distributors with strict cold-chain and batch integrity.",
  },
  {
    icon: Pill,
    title: "Fast Prescription Refill & Pickup",
    description:
      "Reserve prescriptions online for rapid verification and priority counter collection at Commercial Avenue.",
  },
  {
    icon: Activity,
    title: "Blood Pressure & Glucose Screening",
    description:
      "In-pharmacy clinical monitoring and pharmacist guidance for hypertension and diabetes management.",
  },
  {
    icon: Baby,
    title: "Mother & Baby Healthcare",
    description:
      "Curated prenatal, postnatal, pediatric, and gentle infant care essentials with licensed dosing support.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />

      <main>
        {/* Editorial Clinical Pharmacy Hero */}
        <section className="relative overflow-hidden border-b border-[#064E3B]/10 bg-[#064E3B]">
          {/* Background Hero Photography */}
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="City Chemist Pharmacy clinical dispensing counter in Bamenda"
              className="h-full w-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#04382A]/95 via-[#064E3B]/88 to-[#064E3B]/70" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                {/* Location Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/45 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#FBF7F0] backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                  City Chemist Roundabout · Commercial Avenue, Bamenda
                </div>

                <h1 className="font-display mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Clinical Pharmacy Care You Can Trust in{" "}
                  <span className="text-[#C59B5F]">Bamenda.</span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-100/90 sm:text-lg">
                  Located at City Chemist Roundabout on Food Market Road, we
                  deliver verified genuine medicines, express prescription
                  refills, blood pressure &amp; glucose screenings, and
                  compassionate pharmacist counseling for every family in the
                  North West Region.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#order-form"
                    className="inline-flex items-center gap-2 rounded-full bg-[#059669] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-emerald-500"
                  >
                    Order / Reserve Prescription
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#track-order"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#C59B5F] hover:bg-white/15"
                  >
                    Track Order ({PHARMACY_INFO.demoLookupCode})
                  </a>
                </div>

                {/* Hours & Direct Line Strip */}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-emerald-100/85">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#C59B5F]" />
                    {PHARMACY_INFO.hours} · {PHARMACY_INFO.dutyNotice}
                  </span>
                  <a
                    href={`tel:${PHARMACY_INFO.phones[0].tel}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-[#C59B5F]"
                  >
                    <Phone className="h-4 w-4 text-[#C59B5F]" />
                    {PHARMACY_INFO.phones[0].display}
                  </a>
                </div>
              </div>

              {/* Right Editorial Visual Card */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src="/images/hero.jpg"
                      alt="City Chemist Pharmacy Bamenda Dispensing & Wellness Counter"
                      className="h-64 w-full object-cover sm:h-72"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04382A]/95 via-[#04382A]/60 to-transparent p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C59B5F]">
                        Commercial Avenue Landmark
                      </p>
                      <p className="font-display mt-1 text-lg font-bold text-white">
                        City Chemist Pharmacy — Bamenda
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-100/85">
                        Express Prescription Counter · Diagnostics · Maternal
                        Care
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-[#04382A]/80 p-3.5 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C59B5F]">
                        Refill Readiness
                      </p>
                      <p className="font-display mt-1 text-xl font-bold">
                        20–30 Mins
                      </p>
                      <p className="text-[11px] text-emerald-100/75">
                        Priority online queue
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#04382A]/80 p-3.5 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C59B5F]">
                        Direct Lines
                      </p>
                      <p className="font-display mt-1 text-xl font-bold">
                        4 Active
                      </p>
                      <p className="text-[11px] text-emerald-100/75">
                        WhatsApp &amp; landline
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Clinical Trust Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CLINICAL_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md transition hover:border-[#C59B5F]/50 hover:bg-white/15"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#059669]/25 text-[#C59B5F] ring-1 ring-[#C59B5F]/35">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display mt-3.5 text-base font-bold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/80">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Wellness Catalog & Prescription Pre-Order Form */}
        <CatalogAndOrderSection />

        {/* Live Order / Prescription Tracker */}
        <OrderTrackerSection />

        {/* Medication Availability Check, Corporate/Insurance Inquiry & Location */}
        <StockInquiryAndLocationSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
