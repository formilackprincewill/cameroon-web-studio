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
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export default function EventInquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState("Birthday VIP Takeover");
  const [estimatedGuests, setEstimatedGuests] = useState("25");
  const [preferredDate, setPreferredDate] = useState("");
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
          event_type: eventType,
          estimated_guests: estimatedGuests ? Number(estimatedGuests) : undefined,
          preferred_date: preferredDate,
          message,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not submit your inquiry.");
        return;
      }

      setSuccessMsg(
        json.message ||
          "Thank you! Our VIP events concierge will reach out shortly."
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
      id="events"
      className="border-b border-white/10 bg-[#090B10] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Venue & Contact Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#EAB308]">
              Private Parties &amp; Location
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Host Your Next Celebration on Tavern Street.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              Planning a milestone birthday, after-party, diaspora homecoming, or
              corporate mixer in Kumba? Reserve an entire VIP section with custom
              bottle lineups, live DJ shout-outs, and dedicated grill platters.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#131722] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAB308]/15 text-[#EAB308]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Find Us in Kumba
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#131722] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAB308]/15 text-[#EAB308]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Lounge &amp; Grill Hours
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    Monday – Thursday: 4:00 PM – 2:30 AM
                    <br />
                    Friday – Sunday: 3:00 PM – 4:00 AM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#131722] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAB308]/15 text-[#EAB308]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Direct VIP Hotline &amp; WhatsApp
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#FACC15]">
                    {BUSINESS_PHONE_DISPLAY}
                  </p>
                  <a
                    href={buildWhatsAppLink(
                      "Hello Platinum Snack Bar & VIP Lounge! I have a private party inquiry."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white underline hover:text-[#FACC15]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#EAB308]" />
                    Chat with our VIP Events Host
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#131722] p-6 shadow-2xl sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAB308]/15 text-[#EAB308]">
                  <PartyPopper className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-white">
                    Event &amp; Private Party Inquiry
                  </h3>
                  <p className="text-xs text-[#94A3B8]">
                    Tell us about your celebration — our host responds within 30
                    minutes.
                  </p>
                </div>
              </div>

              {successMsg && (
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <p>{successMsg}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#CBD5E1]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#CBD5E1]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-[#CBD5E1]">
                      Event Type *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-3 text-sm text-white outline-none focus:border-[#EAB308]"
                    >
                      <option value="Birthday VIP Takeover">
                        Birthday VIP Takeover
                      </option>
                      <option value="Private Lounge Section">
                        Private Lounge Section
                      </option>
                      <option value="Corporate / After-Work Mixer">
                        Corporate / After-Work Mixer
                      </option>
                      <option value="Wedding After-Party">
                        Wedding After-Party
                      </option>
                      <option value="Custom Bottle & Grill Package">
                        Custom Bottle &amp; Grill Package
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#CBD5E1]">
                      Est. Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={300}
                      value={estimatedGuests}
                      onChange={(e) => setEstimatedGuests(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-4 py-3 text-sm text-white outline-none focus:border-[#EAB308]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#CBD5E1]">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-3 text-sm text-white outline-none focus:border-[#EAB308]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#CBD5E1]">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#CBD5E1]">
                    Party Details, Music &amp; Bottle Preferences *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your guest count, preferred spirits or champagne, charcoal grill platters, and any custom decor or DJ requests..."
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EAB308] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090B10] transition hover:bg-[#FACC15] disabled:opacity-60 gold-glow"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    "Send Private Party Inquiry"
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
