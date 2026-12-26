"use client";

import { useState } from "react";
import {
  CheckCircle2,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/menu";

export function CateringInquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState("UB Campus / Student Association");
  const [guestCount, setGuestCount] = useState("40");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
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
          guest_count: guestCount ? Number(guestCount) : undefined,
          event_date: eventDate,
          message,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(
          json.error || "Could not submit your inquiry. Please try again."
        );
        return;
      }

      setSuccessMsg(
        json.message ||
          "Thank you! Our catering team will contact you shortly."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setEventDate("");
      setMessage("");
    } catch {
      setErrorMsg("Network error submitting inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="catering"
      className="border-t border-stone-200/80 bg-[#FFF3E2]/55 py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left info column */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E1E]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#C81E1E]">
            <GraduationCap className="h-3.5 w-3.5" />
            Bulk &amp; Campus Catering
          </span>

          <h2 className="font-display mt-4 text-3xl font-black tracking-tight text-[#1C1917] sm:text-4xl">
            Feeding a UB Event, Tech Meetup, or Office Team?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
            From 20-pack shawarma platters for Silicon Mountain hackathons to
            200+ crispy chicken lunch boxes for University of Buea graduations
            and birthdays — our Malingo Street kitchen delivers hot, labeled
            boxes right on schedule.
          </p>

          <div className="mt-7 space-y-4">
            <div className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#C81E1E]">
                <Users className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#1C1917]">
                  Volume Discounts (20+ Packs)
                </p>
                <p className="mt-0.5 text-xs text-stone-600">
                  Custom combo pricing for student clubs, NGOs, weddings &amp;
                  Buea offices.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-white p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#C81E1E]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#1C1917]">
                  Visit Our Malingo Counter
                </p>
                <p className="mt-0.5 text-xs text-stone-600">
                  {BUSINESS_ADDRESS} · Open Daily 9:00 AM – 11:00 PM
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppLink(
                "Hello Dolly Fast Food! I would like a quote for bulk / campus event catering in Buea."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-extrabold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Catering Desk
            </a>
            <a
              href="tel:+237678140682"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-xs font-extrabold text-[#1C1917] hover:border-[#C81E1E] hover:text-[#C81E1E]"
            >
              <Phone className="h-4 w-4 text-[#C81E1E]" />
              {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Right Inquiry Form */}
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5 sm:p-8 lg:col-span-7">
          <h3 className="font-display text-xl font-extrabold text-[#1C1917]">
            Request a Bulk or Event Quote
          </h3>
          <p className="mt-1 text-xs text-stone-500">
            Tell us your headcount and preferred menu items — we reply fast via
            WhatsApp or phone.
          </p>

          {successMsg ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-center gap-2 text-emerald-800">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <h4 className="font-display text-lg font-extrabold">
                  Catering Request Received
                </h4>
              </div>
              <p className="mt-2 text-sm text-emerald-900/80">{successMsg}</p>
              <button
                type="button"
                onClick={() => setSuccessMsg(null)}
                className="mt-5 cursor-pointer rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C81E1E]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Name / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. UB Computer Science Club"
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-bold text-stone-700">
                    Event Type *
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FFFBF5] px-3 py-2.5 text-sm font-semibold text-[#1C1917] focus:border-[#C81E1E] focus:bg-white focus:outline-none"
                  >
                    <option value="UB Campus / Student Association">
                      UB Campus Event
                    </option>
                    <option value="Tech Hub / Office Lunch">
                      Tech / Office Lunch
                    </option>
                    <option value="Birthday / House Party">
                      Birthday / Party
                    </option>
                    <option value="Wedding / Graduation Reception">
                      Graduation / Reception
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Estimated Guests
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={2000}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#C81E1E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Event Date
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FFFBF5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#C81E1E] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="coordinator@example.com"
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Order Details &amp; Delivery Location *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. 50 Classic Chicken Shawarmas + 50 chilled foléré bottles delivered to UB Amphitheatre 750 by 1:00 PM..."
                  className="mt-1 w-full rounded-xl border border-stone-200 bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:bg-white focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1C1917] px-6 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-[#C81E1E] disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {submitting
                  ? "Submitting Catering Request..."
                  : "Send Campus / Bulk Catering Request"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
