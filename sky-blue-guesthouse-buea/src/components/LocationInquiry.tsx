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
  BUSINESS_NAME,
  INQUIRY_TOPICS,
  LOCATION_FULL,
  PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function LocationInquiry() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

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
          topic,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          message,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(
          payload.error || "Unable to submit your inquiry right now."
        );
        return;
      }

      setSuccessMessage(
        payload.message ||
          "Thank you! Our Bokwai reception team has received your inquiry."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="inquiry"
      className="scroll-mt-20 border-t border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Location & Concierge Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
              Extended Stays & Family Inquiries
            </p>
            <h2 className="mt-2 font-serif-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Planning a Family Visit, Monthly Stay, or Group Retreat?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Whether you are visiting family in Buea, working with an NGO or
              university delegation, or seeking a furnished monthly kitchenette
              residence, our team crafts custom long-stay packages with warm,
              personal care.
            </p>

            <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#1E40AF]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                    {LOCATION_FULL}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Quiet residential pocket just off Bokwai Garage Junction —
                    easy access to Molyko, UB, and Buea Town.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#1E40AF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Direct Reception & WhatsApp
                  </p>
                  <a
                    href="tel:+237681564766"
                    className="mt-0.5 block text-sm font-semibold text-[#1E40AF] hover:underline"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#1E40AF]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Reception Hours
                  </p>
                  <p className="mt-0.5 text-sm text-[#0F172A]">
                    Open 24/7 · Standard Check-In 2:00 PM · Check-Out 12:00 PM
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(
                    `Hello ${BUSINESS_NAME}, I would like to ask about a family stay / long-term rental in Buea.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1E40AF]/25 bg-sky-50 px-5 py-2.5 text-xs font-semibold text-[#1E40AF] transition-colors hover:bg-[#1E40AF] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat Directly on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h3 className="font-serif-editorial text-2xl font-semibold text-[#0F172A]">
              Send a Family, Group or Long-Stay Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Share your preferred dates, number of rooms, or monthly rental
              needs and our manager will reply promptly.
            </p>

            {successMessage && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <p>{successMessage}</p>
              </div>
            )}

            {error && (
              <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="inquiry_topic"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  Inquiry Type
                </label>
                <select
                  id="inquiry_topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                >
                  {INQUIRY_TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry_name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                  >
                    Your Name *
                  </label>
                  <input
                    id="inquiry_name"
                    type="text"
                    required
                    placeholder="Full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry_phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="inquiry_phone"
                    type="tel"
                    required
                    placeholder="+237 6XX XXX XXX"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry_email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="inquiry_email"
                  type="email"
                  placeholder="you@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry_message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  Stay Details & Questions *
                </label>
                <textarea
                  id="inquiry_message"
                  rows={4}
                  required
                  placeholder="Tell us your preferred dates, number of guests or rooms, and whether you need a kitchenette or monthly rate..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E40AF] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#152D7A] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Inquiry...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Inquiry to Reception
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
