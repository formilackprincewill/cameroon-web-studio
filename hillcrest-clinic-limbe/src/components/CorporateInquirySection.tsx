"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  CLINIC_PHONES,
  INQUIRY_TOPICS,
} from "@/lib/clinic-data";

export function CorporateInquirySection() {
  const [contactName, setContactName] = useState("");
  const [organization, setOrganization] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact_name: contactName,
          organization,
          phone,
          email,
          topic,
          message,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error || "Please check all fields and try submitting again."
        );
        return;
      }

      setSuccessMessage(
        payload.message ||
          "Thank you. Our Corporate & Referrals team has received your inquiry."
      );
      setContactName("");
      setOrganization("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="corporate-referrals"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Clinic Contact & Corporate Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#059669]">
              Corporate Insurance &amp; Medical Referrals
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Partner With Hillcrest Group Clinic
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              We work closely with corporate HR teams, HMO/insurance providers,
              maritime &amp; energy contractors, and referring physicians across
              Limbe, Buea, and the South West Region.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4F6C]" />
                  <div className="w-full">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Direct Clinic Lines (Call &amp; WhatsApp)
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm">
                      {CLINIC_PHONES.map((p) => (
                        <li
                          key={p.tel}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <span className="text-slate-600">{p.label}</span>
                          <a
                            href={`tel:${p.tel}`}
                            className="font-bold text-[#0B4F6C] hover:text-[#059669]"
                          >
                            {p.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4F6C]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Clinic Location
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                      {BUSINESS_LOCATION}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Easily accessible from Mile 4, Down Beach, GRA, and
                      SONARA corridor.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Clinical Hours
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                      Urgent Care &amp; Inpatient Triage: Open 24 Hours / 7 Days
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Scheduled Outpatient, Lab &amp; Corporate Screenings: Mon – Sat, 07:30 – 19:00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#0B4F6C]">
                <Building2 className="h-5 w-5" />
                <h3 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                  Corporate Insurance &amp; Referral Desk
                </h3>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">
                Request corporate empanelment, bulk staff medical screenings, or
                coordinate a direct physician-to-physician patient transfer.
              </p>

              {successMessage ? (
                <div className="mt-6 rounded-2xl border border-[#059669]/30 bg-white p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#059669]" />
                    <div>
                      <h4 className="font-semibold text-[#0F172A]">
                        Inquiry Submitted Successfully
                      </h4>
                      <p className="mt-1 text-sm text-slate-600">
                        {successMessage}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSuccessMessage(null)}
                        className="mt-4 text-xs font-semibold text-[#0B4F6C] underline"
                      >
                        Send Another Inquiry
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
                        Your Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        placeholder="e.g. Dr. Tabi / HR Manager"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-org"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Company / Insurer / Hospital
                      </label>
                      <input
                        id="inq-org"
                        type="text"
                        placeholder="e.g. Cameroon Maritime Corp / HMO"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Work Email (Optional)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        placeholder="hr@organization.cm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-topic"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                    >
                      Inquiry Category *
                    </label>
                    <select
                      id="inq-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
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
                      htmlFor="inq-message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                    >
                      Details of Corporate Account or Referral *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      placeholder="Specify employee headcount, insurance coverage requirements, or clinical referral details..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B4F6C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#07394F] disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitting
                        ? "Submitting Request..."
                        : "Submit Corporate / Referral Inquiry"}
                    </span>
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
