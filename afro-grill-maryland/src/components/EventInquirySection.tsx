"use client";

import { useState } from "react";
import {
  CalendarHeart,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const DMV_AREAS = [
  "Laurel & Beltsville",
  "Silver Spring & Takoma Park",
  "Bowie & Upper Marlboro",
  "College Park & Greenbelt",
  "Washington, D.C.",
  "Northern Virginia (Alexandria / Arlington / Fairfax)",
];

export default function EventInquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState("Wedding & Reception Catering");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("120");
  const [venueCity, setVenueCity] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          event_type: eventType,
          event_date: eventDate,
          guest_count: guestCount ? Number(guestCount) : undefined,
          venue_city: venueCity,
          message,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(
          json.error || "Please complete all required inquiry fields."
        );
        return;
      }

      setSuccessMsg(
        json.message ||
          "Thank you! Our catering team has received your inquiry."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setEventDate("");
      setVenueCity("");
      setMessage("");
    } catch {
      setErrorMsg(
        "Could not send inquiry right now. Please call or WhatsApp +1 (240) 543-4765."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="catering-inquiry" className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Location & DMV Coverage */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#1F1814]/10 bg-[#F2ECE1] p-7 sm:p-10 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C85A28]">
                Visit Us in Laurel · Cater Across the DMV
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#120E0C]">
                Planning a Wedding, Graduation, or Corporate Event?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6E6259]">
                Whether you need custom menu tastings, traditional Cameroonian
                wedding buffets, or executive corporate platters, our Laurel
                culinary team builds bespoke proposals tailored to your guest
                count and venue.
              </p>

              <div className="mt-7 space-y-4 border-t border-[#1F1814]/10 pt-6 text-sm text-[#120E0C]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A28]" />
                  <div>
                    <p className="font-semibold">Afro Grill — Laurel</p>
                    <p className="text-xs text-[#6E6259]">{BUSINESS_ADDRESS}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A28]" />
                  <div>
                    <p className="font-semibold">{BUSINESS_PHONE_DISPLAY}</p>
                    <p className="text-xs text-[#6E6259]">
                      Direct Call, SMS &amp; WhatsApp Catering Line
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A28]" />
                  <div>
                    <p className="font-semibold">Tue – Sun: 12:00 PM – 10:00 PM</p>
                    <p className="text-xs text-[#6E6259]">
                      Private event catering available 7 days a week
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6259]">
                  DMV Catering Service Areas
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DMV_AREAS.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-[#1F1814]/10 bg-white px-3 py-1 text-xs font-medium text-[#1F1814]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <a
                href={buildWhatsAppLink(
                  "Hello Afro Grill! I'd like to discuss catering for an upcoming DMV event."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#120E0C] px-5 py-3 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#C85A28]"
              >
                <MessageCircle className="h-4 w-4 text-[#D99B38]" />
                Chat Directly with Our Catering Director
              </a>
            </div>
          </div>

          {/* Right: Custom Catering Quote Form */}
          <div className="rounded-3xl border border-[#1F1814]/10 bg-white p-7 shadow-lg sm:p-10 lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C85A28]/10 text-[#C85A28]">
                <CalendarHeart className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#120E0C]">
                  Request a Custom Event Quote
                </h3>
                <p className="text-xs text-[#6E6259]">
                  Ideal for 50–500+ guests, tastings, and custom Cameroonian &amp;
                  fusion menus.
                </p>
              </div>
            </div>

            {successMsg ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-semibold text-emerald-950">
                      Catering Quote Request Received
                    </p>
                    <p className="mt-1 text-sm text-emerald-900/80">
                      {successMsg}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="mt-4 rounded-full bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Dr. Clarisse Nkongho"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (301) 555-0148"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                      Occasion *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                    >
                      <option>Wedding &amp; Reception Catering</option>
                      <option>Traditional Engagement (Knock Door)</option>
                      <option>University Graduation Banquet</option>
                      <option>Corporate / Embassy Event</option>
                      <option>Milestone Birthday / Repast</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                      Event Date
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                      Est. Guests
                    </label>
                    <input
                      type="number"
                      min={10}
                      max={2000}
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                      Venue City (MD/DC/VA)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Bowie, MD"
                      value={venueCity}
                      onChange={(e) => setVenueCity(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                    Menu Vision &amp; Event Details *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your preferred dishes (e.g., Ndolé, Eru, Poulet DG, Charcoal Tilapia, Beef Suya, Foléré), chafing setup needs, or tasting requests..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#120E0C] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#C85A28] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Catering Request...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#D99B38]" />
                      Send Custom Catering Quote Request
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
