"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  PhoneCall,
  Send,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  LEAD_PHARMACIST,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "Medication Availability Check",
  "Health Insurance & Mutuelle",
  "Corporate / NGO Account",
  "Clinic / Wholesale Supply",
  "General Pharmacist Question",
] as const;

export function AvailabilityInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(
    "Medication Availability Check"
  );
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
          topic,
          message,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your inquiry. Please try again.");
        return;
      }

      setSuccessMsg(
        data.message ||
          "Thank you! Our pharmacy desk has received your inquiry."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="availability"
      className="border-t border-slate-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Location & Corporate Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#065F46]">
              Stock Check, Insurance &amp; Location
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
              Verify rare medications or open a corporate health account.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Looking for a specialized prescription, cold-chain insulin, or
              corporate/NGO health coverage in Buea? Message our dispensing desk
              directly before making the trip.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-[#065F46]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#065F46]">
                    Landmark Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                    {BUSINESS_ADDRESS}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    2 minutes from University of Buea Junction along Molyko Main
                    Road
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-[#065F46]">
                  <PhoneCall className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#065F46]">
                    Phone &amp; WhatsApp Desk
                  </p>
                  <a
                    href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                    className="mt-0.5 block text-sm font-semibold text-[#0F172A] hover:text-[#065F46]"
                  >
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-[#065F46]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#065F46]">
                    Dispensing Hours
                  </p>
                  <p className="mt-0.5 text-sm text-slate-700">
                    Mon – Sat: 07:30 – 21:00 · Sun: 09:00 – 19:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-[#065F46]">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#065F46]">
                    Lead Pharmacist
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                    {LEAD_PHARMACIST} · {BUSINESS_NAME}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h3 className="font-editorial text-2xl font-medium text-[#0F172A]">
                Medication Availability &amp; Insurance Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Our pharmacist team checks live stock and insurance coverage and
                responds via phone or WhatsApp.
              </p>

              {successMsg ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#065F46]" />
                    <div>
                      <p className="text-sm font-semibold text-[#065F46]">
                        Inquiry Received
                      </p>
                      <p className="mt-1 text-sm text-slate-700">{successMsg}</p>
                      <button
                        type="button"
                        onClick={() => setSuccessMsg(null)}
                        className="mt-4 text-xs font-bold text-[#065F46] underline"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Full Name or Organization{" "}
                        <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Dr. Tabi / Buea Health Clinic"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Phone / WhatsApp{" "}
                        <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6XX XXX XXX"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-topic"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="inq-topic"
                        value={topic}
                        onChange={(e) =>
                          setTopic(
                            e.target.value as (typeof INQUIRY_TOPICS)[number]
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none"
                      >
                        {INQUIRY_TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="organization@example.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                    >
                      Medication Name, Dosage, or Account Details{" "}
                      <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please include exact drug name & strength (e.g. Lantus SoloStar, Augmentin 1g) or your corporate/insurance provider name..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#065F46] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#10B981]" />
                        Submit Availability / Insurance Inquiry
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
