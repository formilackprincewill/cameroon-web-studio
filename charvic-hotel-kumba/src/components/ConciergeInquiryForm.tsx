"use client";

import { useState, type FormEvent } from "react";
import {
  MapPin,
  Mail,
  Clock,
  Car,
  Shield,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { HOTEL_PROFILE } from "@/lib/hotel-data";

export function ConciergeInquiryForm() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          subject,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please verify your details and try again.");
        return;
      }

      setSubmitted(true);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setError("Unable to reach concierge desk right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="concierge" className="bg-[#F9F7F3] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Location & Concierge Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#1E4652]">
              Location & 24h Concierge
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-[#121417] sm:text-5xl">
              Visit Charvic on Buea Road, Kumba
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A5E66]">
              Ideally positioned along Kumba&apos;s prime corridor opposite Mokube Street,
              Charvic Luxury Hotel offers serene gated privacy with effortless access to
              commercial centers, event grounds, and regional travel routes.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-sm border border-[#121417]/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#121417] text-[#C59A45]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#121417]">
                    Hotel Address
                  </h3>
                  <p className="mt-1 text-sm text-[#5A5E66]">
                    {HOTEL_PROFILE.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-sm border border-[#121417]/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#1E4652] text-[#F9F7F3]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#121417]">
                    Reservations & Events Email
                  </h3>
                  <a
                    href={`mailto:${HOTEL_PROFILE.email}`}
                    className="mt-1 block text-sm font-medium text-[#1E4652] underline-offset-4 hover:underline"
                  >
                    {HOTEL_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-sm border border-[#121417]/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#C59A45]/20 text-[#121417]">
                  <Clock className="h-5 w-5 text-[#9B7529]" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#121417]">
                    Front Desk & Concierge
                  </h3>
                  <p className="mt-1 text-sm text-[#5A5E66]">
                    {HOTEL_PROFILE.conciergeHours} · Check-in {HOTEL_PROFILE.checkInTime} · Check-out{" "}
                    {HOTEL_PROFILE.checkOutTime}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 rounded-sm border border-[#1E4652]/20 bg-[#1E4652]/5 px-3.5 py-3 text-xs font-medium text-[#1E4652]">
                <Car className="h-4 w-4 shrink-0" />
                Spacious Parking & Airport Shuttle
              </div>
              <div className="flex items-center gap-2.5 rounded-sm border border-[#C59A45]/30 bg-[#C59A45]/10 px-3.5 py-3 text-xs font-medium text-[#121417]">
                <Shield className="h-4 w-4 shrink-0 text-[#9B7529]" />
                24-Hour Secured Compound
              </div>
            </div>
          </div>

          {/* Right Column: Concierge Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#121417]/10 bg-white p-6 shadow-xl shadow-[#121417]/5 sm:p-9">
              <div className="border-b border-[#121417]/10 pb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59A45]">
                  Direct Concierge Desk
                </p>
                <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#121417]">
                  Send a Personal Inquiry
                </h3>
                <p className="mt-1.5 text-sm text-[#5A5E66]">
                  Planning an airport shuttle transfer, group room block, spa session, or
                  custom poolside celebration? Our team responds promptly.
                </p>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-sm border border-emerald-600/30 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
                  <h4 className="font-editorial mt-3 text-2xl font-semibold text-[#121417]">
                    Concierge Message Delivered
                  </h4>
                  <p className="mt-2 text-sm text-[#5A5E66]">
                    Thank you for contacting Charvic Luxury Hotel. Our 24-hour front desk
                    team will respond shortly via email or phone.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-sm bg-[#121417] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F9F7F3] hover:bg-[#1E4652]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Dr. Etape Nkongho"
                        className="w-full rounded-sm border border-[#121417]/15 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6XX XXX XXX"
                        className="w-full rounded-sm border border-[#121417]/15 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="guest@example.com"
                        className="w-full rounded-sm border border-[#121417]/15 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        Inquiry Topic *
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Airport Shuttle / Wedding Tour"
                        className="w-full rounded-sm border border-[#121417]/15 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your dates, preferred suite, shuttle pickup details, or event requirements..."
                      className="w-full rounded-sm border border-[#121417]/15 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2.5 rounded-sm border border-rose-500/30 bg-rose-50 p-3.5 text-sm text-rose-800">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <p>{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#121417] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F9F7F3] transition-colors hover:bg-[#1E4652] disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#C59A45]" />
                        Send to Concierge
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
