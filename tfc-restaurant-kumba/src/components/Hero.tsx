import {
  ArrowRight,
  Clock,
  Flame,
  MapPin,
  Sparkles,
  UtensilsCrossed,
  Wine,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: "Crispy Chicken Buckets",
    text: "Paprika-spiced, crunchy outside, juicy inside — fried hot to order.",
  },
  {
    icon: UtensilsCrossed,
    title: "Roasted Fish & Local Plates",
    text: "Charcoal tilapia, Eru & water fufu, Ndolé, and smoky Kumba jollof.",
  },
  {
    icon: Wine,
    title: "Ice-Cold Bar & Takeaway",
    text: "Frosty Cameroonian beers, fresh juices, dine-in tables & fast pickup.",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#18181B] text-[#FFFDF7]">
      {/* Background Image with Rich Editorial Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="TFC Restaurant and Bar Kosala crispy fried chicken, grilled fish, and bar spread"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#18181B] via-[#18181B]/85 to-[#18181B]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-[#18181B]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
              <MapPin className="h-3.5 w-3.5" />
              Kosala 3 · Pa Mbunda Junction · Kumba
            </div>

            <h1 className="font-display mt-6 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Crispy Chicken,{" "}
              <span className="text-[#F59E0B]">Smoky Grills</span> &amp;
              Ice-Cold Drinks in Kosala.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg">
              Welcome to <strong className="text-white">TFC Restaurant &amp; Bar Kosala</strong> —
              Kumba&apos;s lively neighborhood spot right at Pa Mbunda Junction.
              From golden paprika fried-chicken buckets and charcoal-roasted
              tilapia to hearty Cameroonian dishes and frosty bar buckets, every
              plate is served hot and fast.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#B91C1C]/35 transition hover:bg-[#991B1B]"
              >
                Explore Menu &amp; Order
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#order-book"
                className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/60 bg-[#F59E0B]/10 px-7 py-3.5 text-sm font-bold text-[#F59E0B] transition hover:bg-[#F59E0B] hover:text-[#18181B]"
              >
                Reserve a Table
              </a>
              <a
                href="#track"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-stone-300 underline decoration-stone-500 underline-offset-4 transition hover:text-white"
              >
                Track Existing Order
              </a>
            </div>

            {/* Quick Info Bar */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs font-medium text-stone-300 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#F59E0B]" />
                Open Daily: 10:00 AM – 11:30 PM
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#F59E0B]" />
                Dine-In · Takeaway · Kumba Delivery
              </span>
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#18181B]/80 p-6 shadow-2xl backdrop-blur-md sm:p-7">
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                <img
                  src="/images/hero.jpg"
                  alt="Signature TFC Crispy Chicken Bucket and Roasted Fish at Kosala 3"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 rounded-full bg-[#B91C1C] px-3.5 py-1 text-xs font-bold text-white shadow">
                  Fresh from the Kosala Fryer &amp; Grill
                </div>
              </div>

              <div className="space-y-4">
                {HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-display text-sm font-bold text-white">
                          {item.title}
                        </h2>
                        <p className="mt-0.5 text-xs leading-relaxed text-stone-400">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
