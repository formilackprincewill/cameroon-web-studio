"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Send,
  Trees,
} from "lucide-react";
import {
  HOURS_FULL,
  LOCATION_FULL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "Outdoor Garden Party & Catering",
  "Group Table Reservation",
  "Daily Takeaway / Corporate Lunch",
  "Special Dietary or Menu Question",
];

export function LocationInquiry() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: name,
          customer_phone: phone,
          customer_email: email,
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
          "Thank you! Our Garden Park hospitality team will reply shortly."
      );
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error. Please retry or message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="location" className="bg-[#FAF8F3] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Location & Atmosphere Column */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#1A3B2B] p-8 text-[#FAF8F3] shadow-xl lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F7E8D4]">
                Visit Us in Kumba Town
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold">
                Beside the Post Office, Surrounded by Palms
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F3]/80">
                Easy to find in the commercial center of Kumba Town, Garden Park
                Restaurant pairs indoor air-cooled comfort with a breezy,
                lantern-lit outdoor garden courtyard.
              </p>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F3]/10 text-[#F7E8D4]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#FAF8F3]">Address</p>
                    <p className="mt-0.5 text-[#FAF8F3]/75">{LOCATION_FULL}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F3]/10 text-[#F7E8D4]">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#FAF8F3]">
                      Verified Daily Hours
                    </p>
                    <p className="mt-0.5 text-[#FAF8F3]/75">{HOURS_FULL}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F3]/10 text-[#F7E8D4]">
                    <Trees className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#FAF8F3]">
                      Indoor &amp; Al Fresco Seating
                    </p>
                    <p className="mt-0.5 text-[#FAF8F3]/75">
                      Shaded tables for couples, families, business lunches &amp;
                      private garden lawn events for 40+ guests.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#FAF8F3]/15 pt-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C67A2E] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#A5611E]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Direct: {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>

          {/* Event & Hospitality Inquiry Form */}
          <div className="rounded-3xl border border-[#1A3B2B]/12 bg-white p-8 shadow-lg shadow-[#1A3B2B]/5 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C67A2E]">
              Event &amp; Catering Desk
            </p>
            <h3 className="font-display mt-2 text-2xl font-semibold text-[#1A3B2B] sm:text-3xl">
              Planning a Custom Celebration or Group Lunch?
            </h3>
            <p className="mt-2 text-sm text-[#5C5851]">
              Send our Kumba hospitality manager a note for custom buffet menus,
              corporate accounts, or private courtyard bookings.
            </p>

            {success ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-semibold">Inquiry Received</p>
                    <p className="mt-1 text-sm text-emerald-900">{success}</p>
                    <button
                      type="button"
                      onClick={() => setSuccess(null)}
                      className="mt-4 rounded-full bg-[#1A3B2B] px-4 py-2 text-xs font-semibold text-[#FAF8F3]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                      Inquiry Topic
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                    >
                      {INQUIRY_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your preferred date, guest count, or menu questions..."
                    className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A3B2B] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] shadow-sm transition-colors hover:bg-[#11281D] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
