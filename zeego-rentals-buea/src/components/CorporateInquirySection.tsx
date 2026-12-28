"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
} from "@/lib/fleet";

const TOPICS = [
  "Corporate / NGO Monthly Fleet Retainer",
  "Wedding Convoy & Event Charter",
  "Douala Airport (DLA) Group Transfer",
  "Kumba / Limbe Multi-Day Field Mission",
  "Long-Term Vehicle Lease (30+ Days)",
];

export function CorporateInquirySection() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          customer_name: name,
          customer_phone: phone,
          customer_email: email,
          message,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Could not submit your inquiry. Please try again."
        );
        return;
      }

      setSuccessMsg(
        payload.message ||
          "Thank you! Our Buea corporate desk has received your charter inquiry."
      );
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setErrorMsg("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="corporate" className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* LEFT: CORPORATE & HUB INFO */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
                Corporate &amp; Event Logistics
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F141E] sm:text-4xl">
                Need a Multi-Vehicle Charter or NGO Fleet?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                We partner with international NGOs, Silicon Mountain tech teams,
                university delegations, and wedding planners across the South
                West Region with official proforma invoices and dedicated
                standby vehicles.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <div>
                    <p className="text-sm font-bold text-[#0F141E]">
                      Mayor Street, Molyko Hub
                    </p>
                    <p className="text-xs text-slate-600">{BUSINESS_LOCATION}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div>
                    <p className="text-sm font-bold text-[#0F141E]">
                      Direct Dispatch &amp; WhatsApp Lines
                    </p>
                    <p className="text-xs font-semibold text-slate-700">
                      {PRIMARY_PHONE} · {SECONDARY_PHONE}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <div>
                    <p className="text-sm font-bold text-[#0F141E]">
                      Operating Hours
                    </p>
                    <p className="text-xs text-slate-600">
                      Molyko Office: Mon–Sun 06:30 – 21:00 · DLA Airport
                      Transfers: 24/7
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: CORPORATE INQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <Building2 className="h-5 w-5 text-[#059669]" />
                <h3 className="font-display text-xl font-bold text-[#0F141E]">
                  Request a Custom Charter Quote
                </h3>
              </div>

              {successMsg ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                  <div className="flex items-center gap-2.5 text-[#047857]">
                    <CheckCircle2 className="h-6 w-6" />
                    <p className="font-display text-lg font-bold">
                      Charter Inquiry Submitted
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-emerald-900">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="mt-4 rounded-lg bg-[#059669] px-4 py-2 text-xs font-bold text-white hover:bg-[#047857]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Charter Type
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                    >
                      {TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Name / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Buea Tech Hub / Dr. Tabi"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Work Email (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="operations@organization.org"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Vehicle Count, Dates &amp; Route Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us how many vehicles you need, target dates, routes (Buea, Limbe, Kumba, Douala), and whether you require a formal proforma invoice..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F141E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#059669] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Request...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Charter Inquiry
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
