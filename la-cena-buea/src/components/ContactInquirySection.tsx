"use client";

import { useState } from "react";
import {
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
  BUSINESS_PHONE_RAW,
  buildWhatsAppUrl,
} from "@/lib/menu";

const TOPICS = [
  "Private Dining & Events",
  "Birthday / Celebration",
  "Corporate Dinner",
  "Live Music & Lounge",
  "General Question",
] as const;

export function ContactInquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] =
    useState<(typeof TOPICS)[number]>("Private Dining & Events");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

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
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not send inquiry. Please try again.");
        return;
      }
      setSuccess(
        data.message ||
          "Thank you! Our Molyko concierge team will reach out shortly."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending inquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative border-t border-[#D4A359]/15 bg-[#0D0A0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Location & Concierge Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A359]">
              Private Events &amp; Location
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium text-[#FAF6F0] sm:text-4xl">
              Host Your Next{" "}
              <span className="italic text-[#D4A359]">Molyko Gathering</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B9AEA0]">
              Planning an executive dinner, birthday toast, graduation banquet,
              or private lounge buyout in Buea? Share your vision with our
              events concierge.
            </p>

            <div className="mt-8 space-y-5 rounded-2xl border border-[#D4A359]/20 bg-[#161113] p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A359]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                    Address
                  </p>
                  <p className="mt-1 text-sm text-[#B9AEA0]">
                    {BUSINESS_LOCATION}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A359]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-sm text-[#B9AEA0]">
                    Mon – Thu: 12:00 PM – 1:00 AM
                    <br />
                    Fri – Sun: 12:00 PM – 2:00 AM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A359]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:+${BUSINESS_PHONE_RAW}`}
                    className="mt-1 block text-sm font-medium text-[#E8C78B] hover:underline"
                  >
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_NAME}! I have a private event or dining inquiry.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4A359]/50 bg-[#0D0A0B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8C78B] transition-colors hover:bg-[#D4A359] hover:text-[#0D0A0B]"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-6 sm:p-8"
            >
              <h3 className="font-editorial text-2xl text-[#FAF6F0]">
                Send an Event or General Inquiry
              </h3>
              <p className="mt-1 text-sm text-[#B9AEA0]">
                Our hospitality manager responds promptly via WhatsApp or phone.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                    Inquiry Topic
                  </label>
                  <select
                    value={topic}
                    onChange={(e) =>
                      setTopic(e.target.value as (typeof TOPICS)[number])
                    }
                    className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                  Event Details or Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your preferred date, estimated guest count, menu ideas, or questions..."
                  className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                />
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              {success && (
                <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-200">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#C85A32] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] transition-all hover:bg-[#D96940] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Inquiry
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
