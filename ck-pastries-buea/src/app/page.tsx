import Link from "next/link";
import {
  ArrowRight,
  Award,
  CakeSlice,
  Clock,
  Heart,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import BakeryShowcase from "@/components/BakeryShowcase";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  SAMPLE_TRACKING_CODE,
  buildWhatsAppLink,
} from "@/lib/catalog";

const TESTIMONIALS = [
  {
    name: "Mireille T.",
    location: "Molyko · UB Graduation",
    quote:
      "Our two-tier rose-berry red velvet cake stole the entire graduation dinner! Moist, not overly sweet, and delivered right on time near UB Junction.",
  },
  {
    name: "Nkwenti F.",
    location: "Bonduma · Corporate Seminar",
    quote:
      "We ordered two executive pastry boxes and 36 warm beef meat pies for a workshop in Buea. Every single pie was flaky and still warm on arrival.",
  },
  {
    name: "Clarisse & Desmond",
    location: "Great Soppo · Wedding",
    quote:
      "From the private tasting to the 3-tier wedding centerpiece, C$K Pastries turned our mood board into edible art. Guests are still talking about the chin-chin jars!",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#3B1F1B]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#3B1F1B]/8 bg-gradient-to-b from-[#FAF3E8] via-[#FFFDF9] to-[#FFFDF9]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D99B38]/35 bg-[#FFFDF9] px-4 py-1.5 text-xs font-bold text-[#C94A6A] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D99B38]" />
              Same-Day UB &amp; Molyko Delivery · Baked Fresh Daily
            </div>

            <h1 className="font-editorial mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-[#3B1F1B] sm:text-5xl lg:text-6xl">
              Joyful Cakes &amp; Artisanal Pastries,{" "}
              <span className="italic text-[#C94A6A]">Handcrafted in Buea.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6F4E48] sm:text-lg">
              Welcome to <strong className="text-[#3B1F1B]">{BUSINESS_NAME}</strong> in Molyko. From bespoke birthday and wedding cakes to rose-berry cupcakes, flaky golden meat pies, and crisp honey-nutmeg chin-chin — every box is baked to celebrate life&apos;s sweetest moments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#order"
                className="inline-flex items-center gap-2 rounded-full bg-[#C94A6A] px-7 py-3.5 text-sm font-bold text-[#FFFDF9] shadow-md transition hover:bg-[#A93855]"
              >
                Order Cakes &amp; Pastries
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#cake-studio"
                className="inline-flex items-center gap-2 rounded-full border border-[#3B1F1B]/18 bg-[#FFFDF9] px-6 py-3.5 text-sm font-bold text-[#3B1F1B] transition hover:border-[#C94A6A] hover:text-[#C94A6A]"
              >
                Custom Cake Studio
              </a>
            </div>

            {/* Quick Highlights */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#3B1F1B]/10 pt-6">
              <div>
                <p className="font-editorial text-2xl font-bold text-[#3B1F1B]">45 min</p>
                <p className="text-xs text-[#6F4E48]">UB / Molyko Dispatch</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-bold text-[#C94A6A]">100%</p>
                <p className="text-xs text-[#6F4E48]">Real Butter &amp; Cocoa</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-bold text-[#D99B38]">4.9 ★</p>
                <p className="text-xs text-[#6F4E48]">Loved Across Buea</p>
              </div>
            </div>
          </div>

          {/* Hero Photography */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#3B1F1B]/10 bg-[#FAF3E8] shadow-xl">
              <img
                src="/images/hero.jpg"
                alt="C$K Pastries handcrafted celebration cake and artisanal pastries in Molyko, Buea"
                className="h-[380px] w-full object-cover sm:h-[480px] lg:h-[540px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3B1F1B]/85 via-[#3B1F1B]/35 to-transparent p-6 text-[#FFFDF9]">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#F7E8C9] uppercase">
                  Molyko Signature Collection
                </p>
                <p className="font-editorial mt-1 text-xl font-semibold">
                  Custom Birthday &amp; Wedding Cakes · Warm Meat Pies · Cupcake Boxes
                </p>
              </div>
            </div>

            {/* Floating Live Tracker Pill */}
            <a
              href="#track"
              className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#3B1F1B]/10 bg-[#FFFDF9] px-4 py-3 shadow-md transition hover:border-[#C94A6A]/40 sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF0F2] text-[#C94A6A]">
                <Truck className="h-5 w-5" />
              </span>
              <div className="text-left">
                <p className="text-xs font-bold text-[#3B1F1B]">
                  Live Order Tracking
                </p>
                <p className="text-[11px] text-[#6F4E48]">
                  Try demo code <span className="font-semibold text-[#C94A6A]">{SAMPLE_TRACKING_CODE}</span>
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* STORY & CRAFT SECTION */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border border-[#3B1F1B]/10 bg-[#FAF3E8] shadow-md">
              <img
                src="/images/bakery.jpg"
                alt="Fresh pastries, cupcakes and golden meat pies at C$K Pastries Molyko bakery"
                className="h-[340px] w-full object-cover sm:h-[420px]"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C94A6A] uppercase">
              Our Molyko Patisserie Story
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold text-[#3B1F1B] sm:text-4xl">
              Warm Buttercream Mornings at the Foot of Mount Cameroon
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6F4E48]">
              Every morning in Molyko, our ovens warm up before dawn — folding rich Cameroonian cocoa, velvety buttercream, fragrant nutmeg, and slow-simmered savory fillings into pastries that taste like home and look like a celebration.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Award,
                  title: "Small-Batch Craft",
                  desc: "Baked fresh daily with zero shortcuts or artificial aftertaste.",
                },
                {
                  icon: Clock,
                  title: "On-Time Buea Delivery",
                  desc: "Fast dispatch to UB, Molyko, Bonduma, Soppo & Mile 17.",
                },
                {
                  icon: Heart,
                  title: "Bespoke Designs",
                  desc: "Custom colors, piped messages & floral tiers tailored to you.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#3B1F1B]/8 bg-[#FAF3E8]/70 p-4"
                >
                  <item.icon className="h-5 w-5 text-[#C94A6A]" />
                  <h3 className="font-editorial mt-2.5 text-base font-bold text-[#3B1F1B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6F4E48]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE BAKERY EXPERIENCE */}
      <main className="pb-24">
        <BakeryShowcase />

        {/* TESTIMONIALS */}
        <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C94A6A] uppercase">
              Sweet Words From Buea
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold text-[#3B1F1B] sm:text-4xl">
              Celebrated Across Molyko &amp; Beyond
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col justify-between rounded-3xl border border-[#3B1F1B]/10 bg-[#FAF3E8]/65 p-6"
              >
                <div>
                  <div className="flex gap-1 text-[#D99B38]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#3B1F1B]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#3B1F1B]/10 pt-3">
                  <p className="font-editorial text-base font-bold text-[#3B1F1B]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#6F4E48]">{t.location}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#3B1F1B]/10 bg-[#3B1F1B] text-[#FFFDF9]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF9]/10 text-[#D99B38]">
                  <CakeSlice className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-editorial block text-xl font-bold">
                    {BUSINESS_NAME}
                  </span>
                  <span className="text-[11px] tracking-[0.16em] text-[#F7E8C9] uppercase">
                    Molyko · Buea Patisserie
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FFFDF9]/75">
                Handcrafted birthday &amp; wedding cakes, cupcake boxes, flaky beef meat pies, honey-nutmeg chin-chin &amp; joyful catering in the heart of Molyko, Buea.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-editorial text-lg font-semibold text-[#F7E8C9]">
                Visit &amp; Contact Us
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FFFDF9]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D99B38]" />
                  <span>{BUSINESS_LOCATION}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#D99B38]" />
                  <a
                    href={buildWhatsAppLink("Hello C$K Pastries! I have a question.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F7E8C9]"
                  >
                    {BUSINESS_PHONE_DISPLAY} (Call &amp; WhatsApp)
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#D99B38]" />
                  <span>Mon – Sat: 7:30 AM – 8:00 PM · Sun: 11:00 AM – 6:00 PM</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-editorial text-lg font-semibold text-[#F7E8C9]">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#FFFDF9]/80">
                <li>
                  <a href="#menu" className="hover:text-[#F7E8C9]">
                    Bakery Menu
                  </a>
                </li>
                <li>
                  <a href="#cake-studio" className="hover:text-[#F7E8C9]">
                    Custom Cake Configurator
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-[#F7E8C9]">
                    Track Order ({SAMPLE_TRACKING_CODE})
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-[#F7E8C9] hover:underline"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#D99B38]" />
                    Staff Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#FFFDF9]/12 pt-6 text-xs text-[#FFFDF9]/55 sm:flex-row">
            <p>© {new Date().getFullYear()} {BUSINESS_NAME} · Molyko, Buea, Cameroon.</p>
            <p>Baked with buttercream joy &amp; Cameroonian cocoa.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
