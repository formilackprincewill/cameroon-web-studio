"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  buildWhatsAppLink,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "List My Property (Landlord)",
  "Corporate / NGO Relocation",
  "Land Verification & Purchase",
  "Long-Term Fleet Contract",
  "General Agency Inquiry",
] as const;

export function LandlordInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(
    "List My Property (Landlord)"
  );
  const [propertyLocation, setPropertyLocation] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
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
          property_location: propertyLocation,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not submit your inquiry.");
        return;
      }

      setSuccessMsg(
        json.message || "Your inquiry has been sent to our Molyko–Buea Town desk."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPropertyLocation("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="landlords"
      className="scroll-mt-20 border-t border-[#0F172A]/10 bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Office & Value Prop */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D97706] uppercase">
              Landlords &amp; Corporate Desk
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              List a Property or Plan a Corporate Relocation in Buea
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/70">
              Own apartments, student hostels, offices, or titled land in Buea?
              Or relocating NGO, university, or tech staff to Silicon Mountain?
              Our agency manages vetting, photography, lease contracts, and
              dedicated fleet transport.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#0F172A]/10 bg-[#F8F7F4] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#0F172A]/60 uppercase">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                    {BUSINESS_LOCATION}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#0F172A]/60 uppercase">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:${BUSINESS_PHONE_TEL}`}
                    className="mt-0.5 block text-sm font-semibold text-[#0F172A] hover:text-[#D97706]"
                  >
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0F172A]/70" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#0F172A]/60 uppercase">
                    Agency Hours
                  </p>
                  <p className="mt-0.5 text-sm text-[#0F172A]/80">
                    Monday – Saturday: 8:00 AM – 6:30 PM (Vehicle dispatch 24/7)
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(
                    `Hello ${BUSINESS_NAME}, I would like to discuss listing a property or arranging corporate relocation in Buea.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#047857] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#065F46]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Speak Directly on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#0F172A]/12 bg-[#F8F7F4] p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] text-[#F59E0B]">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#0F172A]">
                    Landlord &amp; Relocation Inquiry Form
                  </h3>
                  <p className="text-xs text-[#0F172A]/65">
                    Logged directly into our agency staff portal for same-day
                    follow-up.
                  </p>
                </div>
              </div>

              {successMsg && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#047857]/30 bg-emerald-50 p-4 text-sm text-[#047857]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {error && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                    >
                      Your Name / Organization *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Dr. Atemkeng / Horizon NGO"
                      className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-topic"
                      className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                    >
                      Inquiry Type *
                    </label>
                    <select
                      id="inq-topic"
                      value={topic}
                      onChange={(e) =>
                        setTopic(
                          e.target.value as (typeof INQUIRY_TOPICS)[number]
                        )
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                    >
                      {INQUIRY_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="inq-location"
                      className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                    >
                      Neighborhood / Area (Optional)
                    </label>
                    <input
                      id="inq-location"
                      type="text"
                      value={propertyLocation}
                      onChange={(e) => setPropertyLocation(e.target.value)}
                      placeholder="e.g. Molyko, GRA, Bolifamba, Bokwango"
                      className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                  >
                    Property or Relocation Details *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your property units, asking price, land certificate status, or team housing & fleet requirements..."
                    className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#B45309] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Agency Inquiry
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
