"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const TOPICS = [
  "Medication Stock Check",
  "Clinic / Hospital Supply",
  "Corporate First-Aid Kit",
  "Pharmacist Advice",
] as const;

export function AvailabilityInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(
    "Medication Stock Check"
  );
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
          topic,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not send inquiry. Please try again.");
        return;
      }

      setSuccessMsg(
        data.message || "Your inquiry has been received by our pharmacy team."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setErrorMsg("Network error. Please try again or reach us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappDirect = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} (BP 215), I would like to check medication availability or clinic supply.`
  );

  return (
    <section id="inquiry" className="py-16 sm:py-20 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Location & Institutional Supply Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B4F6C]">
                Stock Verification &amp; B2B Supply
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#0F172A]">
                Check Medication Availability or Clinic Supply
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Looking for a specialist prescription, pediatric formulation, or
                bulk supply for a clinic, school, or workplace in Meme Division?
                Send our dispensing desk a direct request.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xs">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#0B4F6C] shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Central Pharmacy Address
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-5 w-5 text-[#15803D] shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Pharmacist Desk &amp; WhatsApp
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#0B4F6C]">
                    {BUSINESS_PHONE_DISPLAY}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-[#0B4F6C] shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Opening Hours
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Mon – Sat: 07:30 – 20:30 · Sunday: 09:00 – 19:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 text-[#0B4F6C] shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Clinics, NGOs &amp; Corporate Accounts
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Dedicated first-aid replenishment and verified wholesale
                    invoicing for institutions across Kumba.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50 px-4 py-3 text-sm font-semibold text-[#15803D] hover:bg-emerald-100 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat Directly on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
              Send Stock or Supply Inquiry
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Logged directly into our pharmacy team inbox for rapid stock
              confirmation.
            </p>

            {successMsg ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-center gap-2 text-[#15803D]">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-semibold text-sm">Inquiry Sent</p>
                </div>
                <p className="mt-2 text-sm text-slate-700">{successMsg}</p>
                <button
                  type="button"
                  onClick={() => setSuccessMsg(null)}
                  className="mt-4 inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Name / Clinic Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Dr. Nkeng or Mary T."
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Email{" "}
                      <span className="font-normal text-slate-400">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="clinic@example.com"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-topic"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Inquiry Category *
                    </label>
                    <select
                      id="inq-topic"
                      value={topic}
                      onChange={(e) =>
                        setTopic(e.target.value as (typeof TOPICS)[number])
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Medication Name, Strength, or Supply List *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Please include medication name, dosage strength (e.g. 500mg), quantity needed, or clinic supply requirements..."
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B4F6C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#07384E] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending Inquiry..." : "Submit Stock Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
