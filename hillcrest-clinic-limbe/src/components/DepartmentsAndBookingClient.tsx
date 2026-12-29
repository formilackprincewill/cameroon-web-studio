"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  MessageCircle,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  APPOINTMENT_TIME_SLOTS,
  CLINICAL_SERVICES,
  DEPARTMENT_TABS,
  type DepartmentTabId,
  formatXaf,
  getServiceById,
} from "@/lib/clinic-data";

interface BookingReceipt {
  reference_code: string;
  status: string;
  service_name: string;
  department: string;
  total_xaf: number;
  scheduled_date: string;
  scheduled_time: string;
  summary: string;
  whatsapp_url: string;
}

function getDefaultDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function DepartmentsAndBookingClient() {
  const [activeTab, setActiveTab] =
    useState<DepartmentTabId>("general-specialist");
  const [selectedServiceId, setSelectedServiceId] =
    useState<string>("gen-consultation");

  // Form state
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [visitType, setVisitType] = useState<
    "in_clinic" | "urgent_fast_track" | "corporate_billed"
  >("in_clinic");
  const [preferredDate, setPreferredDate] = useState(getDefaultDateString);
  const [preferredTime, setPreferredTime] = useState<string>(
    APPOINTMENT_TIME_SLOTS[1]
  );
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeDepartment = useMemo(
    () =>
      DEPARTMENT_TABS.find((t) => t.id === activeTab) ?? DEPARTMENT_TABS[0],
    [activeTab]
  );

  const visibleServices = useMemo(
    () => CLINICAL_SERVICES.filter((s) => s.departmentId === activeTab),
    [activeTab]
  );

  const selectedService = useMemo(
    () => getServiceById(selectedServiceId) ?? CLINICAL_SERVICES[0],
    [selectedServiceId]
  );

  function handleSelectService(serviceId: string) {
    setSelectedServiceId(serviceId);
    setReceipt(null);
    setErrorMessage(null);
    const el = document.getElementById("book-appointment");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_name: patientName,
          patient_phone: patientPhone,
          patient_email: patientEmail,
          service_id: selectedServiceId,
          visit_type: visitType,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          insurance_provider: insuranceProvider,
          clinical_notes: clinicalNotes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.error ||
            "Could not complete your booking. Please check your details."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
      setPatientName("");
      setPatientPhone("");
      setPatientEmail("");
      setInsuranceProvider("");
      setClinicalNotes("");
    } catch {
      setErrorMessage(
        "Network error while submitting your appointment. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* SECTION 1: Interactive Clinical Departments & Screening Packages */}
      <section id="departments" className="bg-[#F8FAFC] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#059669]">
              Clinical Departments &amp; Transparent XAF Fees
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Multidisciplinary Care &amp; Preventive Screening Packages
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explore our four core clinical divisions. Select any consultation,
              diagnostic panel, or health check to pre-fill your online appointment
              request immediately.
            </p>
          </div>

          {/* 4 Interactive Department Tabs */}
          <div
            role="tablist"
            aria-label="Clinical Departments"
            className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
          >
            {DEPARTMENT_TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-4 py-3 text-left text-xs font-semibold transition sm:px-5 sm:text-sm ${
                    isActive
                      ? "bg-[#0B4F6C] text-white shadow-md shadow-[#0B4F6C]/20"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#0B4F6C]/40 hover:text-[#0B4F6C]"
                  }`}
                >
                  {tab.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Active Department Header */}
          <div className="mt-8 rounded-2xl border border-[#0B4F6C]/15 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-end">
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] sm:text-3xl">
                  {activeDepartment.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#0B4F6C]">
                  {activeDepartment.subtitle}
                </p>
                <p className="mt-2 max-w-2xl text-sm text-slate-600">
                  {activeDepartment.leadStatement}
                </p>
              </div>
              <div className="shrink-0 rounded-xl bg-[#ECFDF5] px-4 py-2.5 text-xs font-semibold text-[#059669]">
                All fees shown in Central African CFA Franc (XAF)
              </div>
            </div>

            {/* Services Grid */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {visibleServices.map((service) => {
                const isSelected = service.id === selectedServiceId;
                return (
                  <div
                    key={service.id}
                    className={`flex flex-col justify-between rounded-2xl border p-5 transition sm:p-6 ${
                      isSelected
                        ? "border-[#0B4F6C] bg-[#0B4F6C]/[0.03] ring-2 ring-[#0B4F6C]/15"
                        : "border-slate-200 bg-[#F8FAFC]/60 hover:border-[#0B4F6C]/40 hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-editorial text-xl font-semibold text-[#0F172A]">
                            {service.name}
                          </h4>
                          {service.badge && (
                            <span className="rounded-full bg-[#059669]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#059669]">
                              {service.badge}
                            </span>
                          )}
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-lg font-extrabold text-[#0B4F6C]">
                            {formatXaf(service.feeXaf)}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500">
                            {service.durationOrTurnaround}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {service.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs font-medium text-slate-700"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4">
                      <span className="text-xs font-medium text-slate-500">
                        {isSelected ? "Selected for booking" : "Walk-in or scheduled"}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectService(service.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                          isSelected
                            ? "bg-[#059669] text-white"
                            : "bg-[#0B4F6C] text-white hover:bg-[#07394F]"
                        }`}
                      >
                        <span>
                          {isSelected ? "Selected · Book Below" : "Book This Service"}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Online Patient Appointment Booking Form */}
      <section
        id="book-appointment"
        className="bg-clinical-grid border-y border-slate-200/80 bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Summary & Guidance Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#059669]">
                Online Patient Scheduling
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Reserve Your Consultation or Diagnostic Visit
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Submit your appointment request online to receive an instant{" "}
                <strong className="font-semibold text-[#0F172A]">
                  HGC-2026-XXXX
                </strong>{" "}
                tracking code. Our Limbe triage desk confirms scheduled slots
                promptly and prepares your clinical file ahead of arrival.
              </p>

              {/* Selected Service Preview Card */}
              <div className="mt-6 rounded-2xl border border-[#0B4F6C]/20 bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B4F6C]">
                  <Stethoscope className="h-4 w-4" />
                  <span>Currently Selected Service</span>
                </div>
                <h3 className="font-editorial mt-2 text-xl font-semibold text-[#0F172A]">
                  {selectedService.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {selectedService.departmentLabel} ·{" "}
                  {selectedService.durationOrTurnaround}
                </p>
                <div className="mt-4 flex items-baseline justify-between border-t border-slate-200 pt-4">
                  <span className="text-xs font-semibold text-slate-600">
                    Standard Clinic Fee
                  </span>
                  <span className="text-xl font-extrabold text-[#0B4F6C]">
                    {formatXaf(selectedService.feeXaf)}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <p>
                    <strong className="text-[#0F172A]">24/7 Urgent Care:</strong>{" "}
                    For emergencies or acute symptoms, walk straight into our
                    Limbe clinic or call +237 6 53 86 03 61.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <p>
                    <strong className="text-[#0F172A]">
                      Insurance &amp; Corporate Billing:
                    </strong>{" "}
                    Bring your HMO card, employer authorization letter, or ID
                    for direct corporate billing.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Booking Form / Receipt */}
            <div className="lg:col-span-7">
              {receipt ? (
                <div className="rounded-2xl border-2 border-[#059669]/30 bg-white p-6 shadow-lg sm:p-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                        Appointment Request Saved
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                        Your Hillcrest Visit is Registered
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-[#0B4F6C]/20 bg-[#F8FAFC] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Appointment Reference Code
                        </p>
                        <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#0B4F6C]">
                          {receipt.reference_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(receipt.reference_code)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#0B4F6C] hover:text-[#0B4F6C]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copiedCode ? "Copied!" : "Copy Code"}</span>
                      </button>
                    </div>

                    <dl className="mt-4 grid gap-3 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-500">Clinical Service</dt>
                        <dd className="font-semibold text-[#0F172A]">
                          {receipt.service_name}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Estimated Fee</dt>
                        <dd className="font-bold text-[#0B4F6C]">
                          {formatXaf(receipt.total_xaf)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Scheduled Date &amp; Time</dt>
                        <dd className="font-semibold text-[#0F172A]">
                          {receipt.scheduled_date} · {receipt.scheduled_time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Current Status</dt>
                        <dd className="inline-flex items-center gap-1.5 font-semibold capitalize text-amber-700">
                          <span className="h-2 w-2 rounded-full bg-amber-500" />
                          {receipt.status}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#047857]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Confirmation via WhatsApp</span>
                    </a>
                    <a
                      href="#track-status"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition hover:border-[#0B4F6C]"
                    >
                      <span>Track Status Below</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="text-xs font-semibold text-slate-500 underline hover:text-[#0B4F6C]"
                    >
                      Book Another Visit
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Clinical Department &amp; Service *
                      </label>
                      <select
                        id="booking-service"
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0F172A] focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      >
                        {DEPARTMENT_TABS.map((dept) => (
                          <optgroup key={dept.id} label={dept.title}>
                            {CLINICAL_SERVICES.filter(
                              (s) => s.departmentId === dept.id
                            ).map((service) => (
                              <option key={service.id} value={service.id}>
                                {service.name} — {formatXaf(service.feeXaf)}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Patient Full Name *
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        placeholder="e.g. Ndi Beatrice Fon"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="patient-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="patient-email"
                        type="email"
                        placeholder="patient@example.com"
                        value={patientEmail}
                        onChange={(e) => setPatientEmail(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="visit-type"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Visit Type *
                      </label>
                      <select
                        id="visit-type"
                        value={visitType}
                        onChange={(e) =>
                          setVisitType(
                            e.target.value as
                              | "in_clinic"
                              | "urgent_fast_track"
                              | "corporate_billed"
                          )
                        }
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      >
                        <option value="in_clinic">Standard In-Clinic Visit</option>
                        <option value="urgent_fast_track">
                          Urgent / Same-Day Fast-Track
                        </option>
                        <option value="corporate_billed">
                          Corporate / HMO Insurance Billing
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Preferred Date *
                      </label>
                      <div className="relative mt-2">
                        <input
                          id="preferred-date"
                          type="date"
                          required
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-time"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Preferred Time Slot *
                      </label>
                      <select
                        id="preferred-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      >
                        {APPOINTMENT_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="insurance-provider"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Insurance / Employer Account (Optional)
                      </label>
                      <input
                        id="insurance-provider"
                        type="text"
                        placeholder="e.g. Self-Pay, AXA, Activa, Allianz, SONARA, Corporate Account"
                        value={insuranceProvider}
                        onChange={(e) => setInsuranceProvider(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="clinical-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Symptoms or Special Notes (Optional)
                      </label>
                      <textarea
                        id="clinical-notes"
                        rows={3}
                        placeholder="Briefly note symptoms, fasting status for lab work, or pregnancy week if applicable..."
                        value={clinicalNotes}
                        onChange={(e) => setClinicalNotes(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      {errorMessage}
                    </div>
                  )}

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar className="h-4 w-4 text-[#0B4F6C]" />
                      <span>
                        Estimated fee:{" "}
                        <strong className="text-[#0F172A]">
                          {formatXaf(selectedService.feeXaf)}
                        </strong>{" "}
                        (payable at clinic or via corporate billing)
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B4F6C] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0B4F6C]/20 transition hover:bg-[#07394F] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>
                        {submitting
                          ? "Confirming Appointment..."
                          : "Confirm Appointment Request"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
