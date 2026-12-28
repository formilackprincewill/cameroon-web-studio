"use client";

import { useState } from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Globe2,
  Loader2,
  Mail,
  MapPin,
  PhoneCall,
  Send,
} from "lucide-react";
import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "Wholesale & Retail Restock",
  "Diaspora Family Supply Plan",
  "Corporate / NGO / School Supply",
  "Export & Vacuum-Packed Agro Goods",
  "General Supply Inquiry",
] as const;

export default function WholesaleInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(
    "Wholesale & Retail Restock"
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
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
          topic,
          message,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error || "Could not submit your inquiry. Please check fields."
        );
        return;
      }

      setSuccessMsg(
        payload.message ||
          "Thank you! Our wholesale & diaspora team will contact you shortly."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="wholesale" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
              Wholesale, Corporate &amp; Diaspora Desk
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#1B4332] sm:text-4xl">
              Need Bulk Sacks, Monthly Family Subscriptions, or Export Packing?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#44403C]">
              We supply restaurants, boarding schools, humanitarian agencies,
              retail provision shops, and Cameroonian families living abroad
              with recurring monthly food deliveries.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5DEC9] bg-white p-4">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1B4332]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1917]">
                    Institutional &amp; Wholesale Supply
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#44403C]">
                    Custom invoicing and scheduled 50kg rice, 20L palm oil, and
                    dried seafood replenishment for South West &amp; Littoral.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5DEC9] bg-white p-4">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1917]">
                    Diaspora Family Care Plans
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#44403C]">
                    Set up monthly or holiday food hampers for parents in Kumba,
                    Buea, Limbe, or Douala with photo confirmation on WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#E5DEC9] pt-6 text-sm text-[#44403C]">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#1B4332]" />
                <span>{BUSINESS_LOCATION}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 text-[#1B4332]" />
                <a
                  href={buildWhatsAppLink(
                    "Hello Kumba Foods & Services Ltd! I have a wholesale or diaspora supply inquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1B4332] hover:underline"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#1B4332]" />
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="font-medium text-[#1B4332] hover:underline"
                >
                  {BUSINESS_EMAIL}
                </a>
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-md sm:p-8">
              <h3 className="font-editorial text-2xl font-semibold text-[#1B4332]">
                Send a Wholesale or Diaspora Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#78716C]">
                Tell us what you need and our Kumba dispatch desk will reply
                with a tailored XAF quote.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                      Name or Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Etame Catering Services"
                      className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="contact@organization.com"
                      className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                      Inquiry Category *
                    </label>
                    <select
                      value={topic}
                      onChange={(e) =>
                        setTopic(
                          e.target.value as (typeof INQUIRY_TOPICS)[number]
                        )
                      }
                      className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                    >
                      {INQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                    Supply Requirements &amp; Destination *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share approximate quantities (e.g. 5x 20L palm oil, 10kg crayfish), delivery town (Kumba, Buea, Douala), or diaspora care frequency."
                    className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {successMsg && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#1B4332]/25 bg-[#F2F7F4] px-4 py-3 text-sm text-[#1B4332]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#102A1F] disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#F59E0B]" />
                      Submit Supply Inquiry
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
