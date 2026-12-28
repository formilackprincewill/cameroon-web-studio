"use client";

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
import { useState } from "react";
import {
  BUSINESS_CITY,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_RAW,
  INQUIRY_TOPICS,
  buildWhatsAppLink,
} from "@/lib/hotel";

export default function GroupInquirySection() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [expectedGuests, setExpectedGuests] = useState("10");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          expected_guests: expectedGuests ? Number(expectedGuests) : undefined,
          preferred_date: preferredDate,
          message,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Could not submit your inquiry.");
        return;
      }

      setSuccessMsg(
        payload.message ||
          "Thank you! Our team has received your group inquiry."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="groups"
      className="border-t border-shamrock/10 bg-ivory-warm/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Location & Corporate Desk Info */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <Building2 className="h-3.5 w-3.5" />
              Corporate, Groups &amp; Events
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-shamrock sm:text-4xl">
              Planning a Delegation, Workshop, or Family Gathering?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-muted">
              Shamrock Hotel welcomes NGO teams, corporate travelers, conference
              delegates, and wedding families with tailored multi-room rates,
              group dining menus, and dedicated coordination.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-shamrock/12 bg-ivory p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-shamrock">
                    Hotel Address
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal">{BUSINESS_CITY}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-shamrock">
                    24/7 Front Desk &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:+${BUSINESS_PHONE_RAW}`}
                    className="mt-0.5 block text-sm font-semibold text-charcoal hover:text-shamrock"
                  >
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-shamrock">
                    Check-In &amp; Check-Out
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal">
                    Check-in from 2:00 PM · Check-out by 12:00 PM
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(
                    "Hello Shamrock Hotel Kumba! I would like to inquire about a group stay or corporate booking."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-shamrock/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-shamrock transition-colors hover:bg-shamrock hover:text-ivory"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  Chat Directly on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-shamrock/12 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-editorial text-2xl font-semibold text-shamrock">
                Send a Group Stay or Event Inquiry
              </h3>
              <p className="mt-1 text-sm text-slate-muted">
                Share your dates, room block count, or catering needs — our
                manager will respond promptly.
              </p>

              {successMsg ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-shamrock" />
                  <h4 className="font-editorial mt-3 text-xl font-semibold text-shamrock">
                    Inquiry Received
                  </h4>
                  <p className="mt-2 text-sm text-charcoal/80">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="mt-5 cursor-pointer rounded-full bg-shamrock px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-shamrock-deep"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="inq_topic"
                        className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="inq_topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-ivory px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                      >
                        {INQUIRY_TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inq_name"
                        className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                      >
                        Your Name / Organization *
                      </label>
                      <input
                        id="inq_name"
                        type="text"
                        required
                        placeholder="e.g. Meme Health Initiative"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-ivory px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq_phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inq_phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-ivory px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq_email"
                        className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="inq_email"
                        type="email"
                        placeholder="coordinator@org.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-ivory px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="inq_guests"
                          className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          Est. Guests
                        </label>
                        <input
                          id="inq_guests"
                          type="number"
                          min={1}
                          max={500}
                          value={expectedGuests}
                          onChange={(e) => setExpectedGuests(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-ivory px-3 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inq_date"
                          className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          Target Date
                        </label>
                        <input
                          id="inq_date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-ivory px-3 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="inq_message"
                        className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                      >
                        Stay / Event Details *
                      </label>
                      <textarea
                        id="inq_message"
                        rows={4}
                        required
                        placeholder="Tell us how many rooms you need, meal requirements, or meeting space details..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-ivory px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-shamrock px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-shamrock-deep disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-gold-light" />
                        Submit Group &amp; Event Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
