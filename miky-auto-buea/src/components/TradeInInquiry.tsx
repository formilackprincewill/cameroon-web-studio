"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Repeat2,
  Send,
} from "lucide-react";
import {
  BUSINESS_CITY,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/inventory";

const TOPICS = [
  "Trade-In Valuation",
  "Custom Import Sourcing",
  "Financing & Installments",
  "Fleet / Corporate Order",
  "General Showroom Inquiry",
] as const;

export function TradeInInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(
    "Trade-In Valuation"
  );
  const [currentVehicle, setCurrentVehicle] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          topic,
          current_vehicle: currentVehicle,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to submit inquiry right now.");
        return;
      }

      setSuccessMsg(
        data.message ||
          "Inquiry received! Our Buea sales desk will reach out shortly."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setCurrentVehicle("");
      setMessage("");
    } catch {
      setError("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappDirect = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} Buea! I would like to discuss a trade-in, custom import, or financing plan.`
  );

  return (
    <section
      id="trade-in"
      className="titanium-grid scroll-mt-20 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Dealership Info */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0C1118]">
              <Repeat2 className="h-3.5 w-3.5 text-[#DC2626]" />
              Trade-In · Custom Import · Financing
            </div>
            <h2 className="font-editorial mt-4 text-3xl font-extrabold tracking-tight text-[#0C1118] sm:text-4xl">
              Upgrade Your Ride or{" "}
              <span className="text-[#DC2626]">Source Direct</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Looking to trade in your current vehicle in Buea, request a
              custom USA/Dubai/Europe auction quote, or arrange a structured
              payment plan? Tell our desk what you need.
            </p>

            {/* Showroom Contact Card */}
            <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-[#0C1118] p-6 text-white shadow-xl">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626]/20 text-[#DC2626]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Showroom Location
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-white">
                    {BUSINESS_NAME} — {BUSINESS_CITY}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Easy access along the Buea main corridor · Private test
                    drive route available
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/20 text-[#F59E0B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Direct Sales &amp; WhatsApp
                  </div>
                  <a
                    href="tel:+237653761808"
                    className="mt-0.5 block font-display text-base font-extrabold text-white hover:text-[#F59E0B]"
                  >
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Showroom Hours
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-slate-200">
                    Monday – Saturday: 08:30 AM – 06:30 PM
                  </div>
                  <div className="text-xs text-slate-400">
                    Sunday: By Private Appointment
                  </div>
                </div>
              </div>

              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp Now
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
              <h3 className="font-display text-xl font-extrabold text-[#0C1118]">
                Send a Trade-In, Import or Financing Request
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Typical response time from our Buea sales advisors: under 30
                minutes during business hours.
              </p>

              {successMsg && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <span>{successMsg}</span>
                </div>
              )}

              {error && (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="e.g. Tabe Roland"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XXX XXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-topic"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                    >
                      Request Category *
                    </label>
                    <select
                      id="inq-topic"
                      value={topic}
                      onChange={(e) =>
                        setTopic(e.target.value as (typeof TOPICS)[number])
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      placeholder="name@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-current"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                  >
                    Current Vehicle (For Trade-In) or Target Model (Optional)
                  </label>
                  <input
                    id="inq-current"
                    type="text"
                    placeholder="e.g. 2015 Toyota Corolla S (LT plates) -> upgrading to 2019 RAV4"
                    value={currentVehicle}
                    onChange={(e) => setCurrentVehicle(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                  >
                    Details &amp; Budget *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    placeholder="Tell us your preferred make/year, budget in XAF, trade-in condition, or financing timeline..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C1118] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#DC2626] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit to Miky Auto Desk
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
