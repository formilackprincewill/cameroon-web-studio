"use client";

import { useState } from "react";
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
import {
  BUSINESS_LOCATION,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/hotel";

const INQUIRY_TYPES = [
  "Corporate & NGO Group Stay",
  "Conference & Meeting Hall",
  "Extended / Long-Stay Rate",
  "Private Event & Catering",
  "General Front-Desk Inquiry",
] as const;

export default function CorporateInquirySection() {
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [organization, setOrganization] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [estimatedRooms, setEstimatedRooms] = useState("5");
  const [preferredDates, setPreferredDates] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiry_type: inquiryType,
          organization,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          estimated_rooms: estimatedRooms ? Number(estimatedRooms) : undefined,
          preferred_dates: preferredDates,
          message,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Could not submit your inquiry.");
        return;
      }

      setSuccessMessage(
        payload.message ||
          "Thank you! Our corporate desk has received your inquiry."
      );
      setOrganization("");
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDates("");
      setMessage("");
    } catch {
      setError("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="corporate"
      className="border-t border-[#14213D]/10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Location & Hospitality Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67E45]">
              Groups, Conferences & Long Stays
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14213D] sm:text-4xl">
              Tailored Rates for Delegations & Extended Visits
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A6577]">
              Planning a multi-room NGO mission, business seminar, wedding party
              block, or 2+ week stay in Kumba? Share your requirements and our
              management desk will reply promptly with preferred XAF rates.
            </p>

            <div className="mt-8 space-y-4 rounded-sm border border-[#14213D]/10 bg-[#F9F7F3] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14213D]">
                    Address
                  </p>
                  <p className="mt-0.5 text-sm text-[#5A6577]">
                    {BUSINESS_LOCATION}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14213D]">
                    Direct Front Desk & WhatsApp
                  </p>
                  <a
                    href={buildWhatsAppLink(
                      "Hello Kanton Hotel! I would like to request group or conference rates in Kumba."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-sm font-semibold text-[#14213D] hover:text-[#A67E45]"
                  >
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14213D]">
                    Reception & Dining Hours
                  </p>
                  <p className="mt-0.5 text-sm text-[#5A6577]">
                    Front Desk: 24 Hours Daily · Restaurant & Bar: 06:30 – 23:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#14213D]">
                    Corporate Invoicing
                  </p>
                  <p className="mt-0.5 text-sm text-[#5A6577]">
                    Official pro-forma invoices and stamped receipts provided for
                    NGOs, government delegations, and companies.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(
                    "Hello Kanton Hotel! We are inquiring about group accommodation / conference hosting in Central Kumba."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#14213D]/20 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#14213D] transition-colors hover:border-[#C59B5F] hover:bg-[#14213D] hover:text-[#F9F7F3]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
                  Message Corporate Desk on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#14213D]/10 bg-[#F9F7F3] p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#14213D]">
                Request a Group, Conference, or Long-Stay Quote
              </h3>
              <p className="mt-1 text-xs text-[#5A6577]">
                All inquiries go directly to Kanton Hotel management in Kumba.
              </p>

              {successMessage && (
                <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <p>{successMessage}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry_type"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                    >
                      Inquiry Category
                    </label>
                    <select
                      id="inquiry_type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                    >
                      Organization / Family Name
                    </label>
                    <input
                      id="organization"
                      type="text"
                      placeholder="e.g. Meme Health Delegation"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq_name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inq_name"
                      type="text"
                      required
                      placeholder="Full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq_phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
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
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="inq_email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq_email"
                      type="email"
                      placeholder="name@org.org"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="estimated_rooms"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                    >
                      Est. Rooms
                    </label>
                    <input
                      id="estimated_rooms"
                      type="number"
                      min={1}
                      max={100}
                      value={estimatedRooms}
                      onChange={(e) => setEstimatedRooms(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="preferred_dates"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                    >
                      Preferred Dates
                    </label>
                    <input
                      id="preferred_dates"
                      type="text"
                      placeholder="e.g. Nov 12–16"
                      value={preferredDates}
                      onChange={(e) => setPreferredDates(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq_message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                  >
                    Requirements & Catering Notes *
                  </label>
                  <textarea
                    id="inq_message"
                    rows={4}
                    required
                    placeholder="Tell us about your group size, conference projector/meal needs, or length of stay..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#14213D] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#F9F7F3] transition-colors hover:bg-[#0D1629] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#C59B5F]" />
                      Submit Group / Corporate Inquiry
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
