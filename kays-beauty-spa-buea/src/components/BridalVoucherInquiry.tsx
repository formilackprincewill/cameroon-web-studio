"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Gift,
  Heart,
  Loader2,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const TOPICS = [
  "Bridal Party Suite",
  "Luxury Gift Voucher",
  "VIP Group Retreat",
  "Skincare Consultation",
] as const;

type InquiryTopic = (typeof TOPICS)[number];

export function BridalVoucherInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState<InquiryTopic>("Bridal Party Suite");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const directWhatsApp = buildWhatsAppLink(
    `Hello Kays Beauty Spa! I would love to inquire about a ${topic} in Buea.`
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          topic,
          preferred_date: preferredDate,
          message,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setError(
          payload?.error || "Could not send your request. Please check your details."
        );
        return;
      }

      setSuccessMessage(
        payload.message ||
          "Thank you! Our concierge team has received your bridal & voucher inquiry."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setError("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="bridal-vouchers"
      className="border-t border-[#2E1A23]/8 bg-[#FDF9F7] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Editorial Left Column */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A96E5E]">
                Bespoke Celebrations &amp; Gifting
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-semibold text-[#2E1A23] sm:text-5xl">
                Bridal Parties &amp; Luxury Gift Vouchers
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#634955]">
                Planning a Buea wedding morning, bridal shower spa retreat, or a
                thoughtful rose-gold gift voucher for someone special? Our
                concierge curates custom packages for every milestone.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-[#2E1A23]/10 bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F6ECE7] text-[#A96E5E]">
                    <Heart className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#2E1A23]">
                      Bridal Glam &amp; Prep Suites
                    </h3>
                    <p className="text-xs text-[#634955]">
                      Private lounge for brides &amp; bridesmaids
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#2E1A23]/10 bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDF3EF] text-[#5B7B6B]">
                    <Gift className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[#2E1A23]">
                      Rose-Gold Spa Gift Vouchers
                    </h3>
                    <p className="text-xs text-[#634955]">
                      Digital or printed keepsake cards from 15,000 XAF
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#2E1A23] p-6 text-[#FDF9F7]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C58B7B]">
                Checkpoint Molyko Sanctuary
              </p>
              <p className="mt-3 flex items-start gap-2.5 text-sm text-[#F5EAE6]/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B7B]" />
                <span>{BUSINESS_LOCATION}</span>
              </p>
              <p className="mt-2.5 flex items-center gap-2.5 text-sm text-[#F5EAE6]/90">
                <Phone className="h-4 w-4 shrink-0 text-[#9BC2AE]" />
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#C58B7B]/60 underline-offset-4 hover:text-[#E8BEB2]"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </div>

          {/* Inquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#2E1A23]/10 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-editorial text-3xl font-semibold text-[#2E1A23]">
                Send a Concierge Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#634955]">
                Share your date, guest count, or voucher value and we will reply
                promptly on WhatsApp or phone.
              </p>

              {successMessage && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#5B7B6B]/30 bg-[#EDF3EF] p-4 text-sm text-[#365244]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5B7B6B]" />
                  <span>{successMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#634955]">
                    Inquiry Type
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                            active
                              ? "bg-[#2E1A23] text-[#FDF9F7]"
                              : "border border-[#2E1A23]/15 bg-[#FDF9F7] text-[#634955] hover:border-[#C58B7B]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                    >
                      Event / Voucher Date (Optional)
                    </label>
                    <input
                      id="inquiry-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                  >
                    Tell Us About Your Request *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share number of bridesmaids, desired treatments, or gift voucher recipient & amount in XAF..."
                    className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C58B7B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E1A23] transition-colors hover:bg-[#B47868] disabled:opacity-65"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending to Concierge...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Submit Concierge Request</span>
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
