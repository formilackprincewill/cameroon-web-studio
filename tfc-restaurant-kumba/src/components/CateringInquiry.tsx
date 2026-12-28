"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  PartyPopper,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/menu";

const TOPICS = [
  "Event Catering & Food Trays",
  "Group Table / Birthday Party",
  "Office & Corporate Lunch Order",
  "Football Matchday VIP Bar Table",
  "General Question",
] as const;

export default function CateringInquiry() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [guestEstimate, setGuestEstimate] = useState("");
  const [eventDate, setEventDate] = useState("");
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
          customer_name: name,
          customer_phone: phone,
          customer_email: email,
          topic,
          guest_estimate: guestEstimate,
          event_date: eventDate,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Please check your inquiry details.");
      } else {
        setSuccessMsg(data.message);
        setName("");
        setPhone("");
        setEmail("");
        setGuestEstimate("");
        setEventDate("");
        setMessage("");
      }
    } catch {
      setError("Network error submitting your inquiry. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="catering" className="bg-[#FFFDF7] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Location & Event Info */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#92400E]">
              <PartyPopper className="h-3.5 w-3.5" />
              Catering &amp; Group Tables
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
              Hosting a Party or Group Hangout in Kumba?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              Whether you need 50 crispy chicken boxes for an office meeting, a
              roasted fish &amp; cold beer VIP table for Champions League night,
              or catering trays for a family celebration in Kosala — our team
              handles it smoothly.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C]/10 text-[#B91C1C]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#18181B]">
                    Visit Us at Pa Mbunda Junction
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    {BUSINESS_LOCATION}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#B45309]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#18181B]">
                    Kitchen &amp; Bar Hours
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">
                    Monday – Sunday: 10:00 AM – 11:30 PM
                    <br />
                    <span className="text-xs text-stone-500">
                      Late-night grill &amp; bar service every Friday &amp;
                      Saturday until midnight.
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#18181B]">
                    Direct Phone &amp; WhatsApp
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#18181B]">
                    {BUSINESS_PHONE_DISPLAY}
                  </p>
                  <a
                    href={buildWhatsAppLink(
                      `Hello ${BUSINESS_NAME}! I have a catering or group table inquiry.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#B91C1C] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Chat with TFC Kosala on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5 sm:p-8">
              <h3 className="font-display text-2xl font-extrabold text-[#18181B]">
                Request Event Catering or Group Booking
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Tell us your date, estimated guests, and preferred dishes — we
                will send a custom XAF quote fast.
              </p>

              {successMsg && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <p className="font-medium">{successMsg}</p>
                </div>
              )}

              {error && (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ndi Elvis"
                      className="w-full rounded-xl border border-stone-300 bg-[#FFFDF7] px-4 py-3 text-sm text-[#18181B] outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="w-full rounded-xl border border-stone-300 bg-[#FFFDF7] px-4 py-3 text-sm text-[#18181B] outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                      Inquiry Type
                    </label>
                    <select
                      value={topic}
                      onChange={(e) =>
                        setTopic(e.target.value as (typeof TOPICS)[number])
                      }
                      className="w-full rounded-xl border border-stone-300 bg-[#FFFDF7] px-4 py-3 text-sm text-[#18181B] outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-stone-300 bg-[#FFFDF7] px-4 py-3 text-sm text-[#18181B] outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                      Estimated Guests
                    </label>
                    <input
                      type="text"
                      value={guestEstimate}
                      onChange={(e) => setGuestEstimate(e.target.value)}
                      placeholder="e.g. 25 guests"
                      className="w-full rounded-xl border border-stone-300 bg-[#FFFDF7] px-4 py-3 text-sm text-[#18181B] outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                      Preferred Event Date
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 bg-[#FFFDF7] px-4 py-3 text-sm text-[#18181B] outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Event &amp; Menu Details *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred dishes (chicken buckets, roasted fish, jollof trays, chilled bar drinks) and any timing notes..."
                    className="w-full rounded-xl border border-stone-300 bg-[#FFFDF7] px-4 py-3 text-sm text-[#18181B] outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B91C1C] px-6 py-4 text-sm font-bold text-white shadow-md shadow-[#B91C1C]/20 transition hover:bg-[#991B1B] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Catering / Group Inquiry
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
