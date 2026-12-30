"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Compass,
  Loader2,
  MapPin,
  Send,
} from "lucide-react";
import { LIMBE_ATTRACTIONS } from "@/lib/catalog";

const INQUIRY_TYPES = [
  "Group Stay",
  "Corporate Retreat",
  "Long-Stay Rate",
  "Event & Custom Request",
] as const;

export function InquiryAndGuideSection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [inquiryType, setInquiryType] =
    useState<(typeof INQUIRY_TYPES)[number]>("Group Stay");
  const [groupSize, setGroupSize] = useState("");
  const [preferredDates, setPreferredDates] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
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
          inquiry_type: inquiryType,
          group_size: groupSize,
          preferred_dates: preferredDates,
          message,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Could not submit your inquiry. Please review your fields."
        );
        return;
      }

      setSuccessMsg(
        payload.message ||
          "Thank you! Our hospitality team has received your inquiry."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setGroupSize("");
      setPreferredDates("");
      setMessage("");
    } catch {
      setErrorMsg("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Limbe Attractions Guide */}
          <div id="limbe-guide" className="scroll-mt-24 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#1B5E4A]">
              <Compass className="h-4 w-4 text-[#C89246]" />
              Neighborhood &amp; Coastal Guide
            </div>
            <h2 className="mt-3 font-editorial text-4xl font-semibold text-[#0F2537] sm:text-5xl">
              Discover the Best of Limbe from Ambas Bay
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#0F2537]/75">
              Positioned minutes from Black &amp; White Roundabout, Victoria
              Guest House Hotel places you effortlessly close to Limbe&apos;s
              botanical heritage, wildlife conservation, and black-sand Atlantic
              coastline.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {LIMBE_ATTRACTIONS.map((place) => (
                <div
                  key={place.name}
                  className="rounded-2xl border border-[#0F2537]/10 bg-white p-5 shadow-xs transition-all hover:border-[#C89246]/50 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E6F0EC] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1B5E4A]">
                      {place.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C89246]">
                      <MapPin className="h-3.5 w-3.5" />
                      {place.distance}
                    </span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#0F2537]">
                    {place.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#0F2537]/75">
                    {place.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Group Stays, Corporate Retreats & Long-Stay Form */}
          <div
            id="group-stays"
            className="scroll-mt-24 rounded-3xl border border-[#0F2537]/12 bg-white p-7 shadow-xl sm:p-9 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F2ECE1] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F2537]">
              <Building2 className="h-3.5 w-3.5 text-[#C89246]" />
              Tailored Hospitality Desk
            </div>
            <h3 className="mt-3 font-editorial text-3xl font-semibold text-[#0F2537] sm:text-4xl">
              Group Stays, Corporate Retreats &amp; Long-Stay Rates
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#0F2537]/75">
              Planning an NGO mission, corporate workshop, diaspora family
              reunion, or 14+ night coastal stay in Limbe? Request custom room
              blocks and negotiated XAF rates.
            </p>

            {successMsg ? (
              <div className="mt-6 rounded-2xl border border-[#1B5E4A]/30 bg-[#E6F0EC] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1B5E4A]" />
                  <div>
                    <p className="font-semibold text-[#0F2537]">
                      Inquiry Received
                    </p>
                    <p className="mt-1 text-sm text-[#0F2537]/80">
                      {successMsg}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="mt-4 rounded-full bg-[#0F2537] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/75"
                    >
                      Full Name / Organization *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="e.g. Dr. Tanyi / Coastal NGO Team"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0F2537]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F2537] focus:border-[#C89246] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/75"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XX XX XX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0F2537]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F2537] focus:border-[#C89246] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-type"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/75"
                    >
                      Inquiry Category
                    </label>
                    <select
                      id="inq-type"
                      value={inquiryType}
                      onChange={(e) =>
                        setInquiryType(
                          e.target.value as (typeof INQUIRY_TYPES)[number]
                        )
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#0F2537]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F2537] focus:border-[#C89246] focus:bg-white focus:outline-none"
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/75"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      placeholder="contact@organization.org"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0F2537]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F2537] focus:border-[#C89246] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-size"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/75"
                    >
                      Estimated Rooms / Guests
                    </label>
                    <input
                      id="inq-size"
                      type="text"
                      placeholder="e.g. 6 rooms / 10 guests"
                      value={groupSize}
                      onChange={(e) => setGroupSize(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0F2537]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F2537] focus:border-[#C89246] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-dates"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/75"
                    >
                      Preferred Dates
                    </label>
                    <input
                      id="inq-dates"
                      type="text"
                      placeholder="e.g. Nov 12 – Nov 18"
                      value={preferredDates}
                      onChange={(e) => setPreferredDates(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0F2537]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F2537] focus:border-[#C89246] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2537]/75"
                  >
                    Stay Requirements *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    placeholder="Tell us about room preferences, airport transfers, catering, or long-stay dates..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0F2537]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0F2537] focus:border-[#C89246] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B5E4A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-sm transition-colors hover:bg-[#0F2537] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Request Custom Quote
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
