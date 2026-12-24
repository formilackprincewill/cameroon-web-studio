"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  HeartPulse,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
  ArrowRight,
  Building2,
} from "lucide-react";
import {
  CLINIC_INFO,
  DENTAL_SERVICES,
  PATIENT_TYPES,
  TIME_SLOTS,
  buildWhatsAppBookingUrl,
  formatXaf,
  getServiceByTitle,
} from "@/lib/clinic-data";

interface CreatedBooking {
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  patient_type: string;
  status: string;
}

interface LookupRecord {
  booking_code?: string;
  customer_name?: string;
  selection_title?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  status?: string;
  created_at?: string;
  metadata?: { patient_type?: string } | null;
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function statusBadgeStyle(status?: string): string {
  switch ((status ?? "pending").toLowerCase()) {
    case "confirmed":
      return "bg-teal-50 text-[#0F766E] border-teal-200";
    case "completed":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "cancelled":
      return "bg-rose-50 text-rose-700 border-rose-200";
    default:
      return "bg-amber-50 text-amber-800 border-amber-200";
  }
}

export default function ClinicExperience() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Booking state
  const [selectedService, setSelectedService] = useState<string>(
    DENTAL_SERVICES[0].title
  );
  const [patientType, setPatientType] = useState<string>(PATIENT_TYPES[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>(TIME_SLOTS[1]);
  const [notes, setNotes] = useState("");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [createdBooking, setCreatedBooking] = useState<CreatedBooking | null>(
    null
  );

  // Live tracker state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);

  // Inquiry state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqSubject, setInqSubject] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqSubmitting, setInqSubmitting] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const activeService =
    getServiceByTitle(selectedService) ?? DENTAL_SERVICES[0];

  function handleSelectServiceAndScroll(serviceTitle: string) {
    setSelectedService(serviceTitle);
    setCreatedBooking(null);
    setBookingError(null);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingError(null);
    setBookingSubmitting(true);

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          selection_title: selectedService,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          patient_type: patientType,
          notes,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setBookingError(json.error ?? "Unable to submit appointment.");
        return;
      }

      setCreatedBooking(json.record);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setNotes("");
    } catch {
      setBookingError(
        "Network error while booking. Please try again or reach us via WhatsApp."
      );
    } finally {
      setBookingSubmitting(false);
    }
  }

  async function runLookup(codeToCheck: string) {
    const cleaned = codeToCheck.trim().toUpperCase();
    if (!cleaned) {
      setLookupError("Please enter a booking reference code.");
      return;
    }
    setLookupCode(cleaned);
    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setLookupError(json.error ?? "No matching booking found.");
        return;
      }
      setLookupResult(json.record);
    } catch {
      setLookupError("Could not reach the clinic tracker. Please try again.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleLookupSubmit(e: React.FormEvent) {
    e.preventDefault();
    await runLookup(lookupCode);
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(null);
    setInqSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inqName,
          customer_phone: inqPhone,
          customer_email: inqEmail,
          subject: inqSubject,
          message: inqMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInqError(json.error ?? "Unable to send your message.");
        return;
      }
      setInqSuccess(
        json.message ??
          "Thank you! Our reception team at St. Pius Dental Clinic will respond shortly."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqSubject("");
      setInqMessage("");
    } catch {
      setInqError("Network error while sending inquiry. Please try WhatsApp.");
    } finally {
      setInqSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0E2439]">
      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E2439] text-white shadow-sm ring-1 ring-[#B98A42]/40 transition group-hover:bg-[#0F766E]">
              <Stethoscope className="h-5 w-5 text-[#D4AB6A]" />
            </div>
            <div>
              <span className="block font-editorial text-lg font-semibold leading-tight tracking-tight text-[#0E2439]">
                St. Pius Dental Clinic
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#0F766E]">
                Molyko · Buea
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
            <a href="#services" className="transition hover:text-[#0E2439]">
              Services &amp; Fees
            </a>
            <a href="#care-room" className="transition hover:text-[#0E2439]">
              Care Room
            </a>
            <a href="#book" className="transition hover:text-[#0E2439]">
              Book Visit
            </a>
            <a href="#track" className="transition hover:text-[#0E2439]">
              Track Status
            </a>
            <a href="#contact" className="transition hover:text-[#0E2439]">
              Location
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0E2439] shadow-xs transition hover:border-[#0E2439]/30 hover:bg-slate-50"
            >
              <Lock className="h-3.5 w-3.5 text-[#B98A42]" />
              Clinic Portal
            </Link>
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0E2439]"
            >
              Book Appointment
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0E2439] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Services &amp; Fees
              </a>
              <a
                href="#care-room"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Care Room
              </a>
              <a
                href="#book"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Book Appointment
              </a>
              <a
                href="#track"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Live Tracker
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Location &amp; Contact
              </a>
              <div className="mt-2 flex items-center gap-2 border-t border-slate-100 pt-3">
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-center text-xs font-semibold text-[#0E2439]"
                >
                  Clinic Portal (/admin)
                </Link>
                <a
                  href="#book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-lg bg-[#0F766E] px-3 py-2.5 text-center text-xs font-semibold text-white"
                >
                  Book Now
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative overflow-hidden bg-[#0E2439] text-white"
      >
        <div className="absolute inset-0">
          <img
            src="/images/hero-dental.jpg"
            alt="St. Pius Dental Clinic modern clinical dental suite in Molyko, Buea"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E2439] via-[#0E2439]/90 to-[#0E2439]/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B98A42]/40 bg-[#0E2439]/80 px-4 py-1.5 text-xs font-medium tracking-wide text-[#E7C993] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#B98A42]" />
                {CLINIC_INFO.locationBadge}
              </div>

              <h1 className="mt-6 font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Gentle, Hospital-Grade{" "}
                <span className="italic text-[#D4AB6A]">Dental Care</span> in
                the Heart of Molyko.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {CLINIC_INFO.affiliation}. From preventive checkups and
                ultrasonic scaling to painless fillings, extractions, and
                cosmetic whitening — delivered with clear XAF fees and calm,
                patient-first precision.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-950/30 transition hover:bg-[#14968C]"
                >
                  <Calendar className="h-4 w-4" />
                  Book Appointment Online
                </a>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AB6A]" />
                  WhatsApp {CLINIC_INFO.whatsappDisplay}
                </a>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-xs text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#D4AB6A]" />
                  Hospital Complex: {CLINIC_INFO.hospitalLineDisplay}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#D4AB6A]" />
                  Mon–Sat · Emergency Relief Available
                </span>
              </div>
            </div>

            {/* Right Editorial Clinical Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/95 text-[#0E2439] shadow-2xl">
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src="/images/hero-dental.jpg"
                    alt="Modern dental chair and sterile clinical environment at St. Pius Dental Clinic"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 rounded-lg bg-[#0E2439]/90 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                    Reference Health Complex Dental Wing
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#0F766E]">
                        Transparent Starting Fee
                      </p>
                      <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#0E2439]">
                        10,000 XAF
                      </p>
                    </div>
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0F766E]">
                      Consultation &amp; Checkup
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      Instant online booking reference (`SPD-2026-XXXX`)
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      1-click WhatsApp confirmation with reception
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      Located on Mayor&apos;s Street, near St. Pius Hospital
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Trust Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-100 px-4 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x sm:px-6 lg:px-8">
          {[
            {
              icon: Building2,
              title: "Hospital-Complex Backed",
              desc: "Affiliated with St. Pius International Community Reference Health Care Complex.",
            },
            {
              icon: ShieldCheck,
              title: "Autoclave Sterilization",
              desc: "Strict infection-control protocols and sealed clinical instruments for every patient.",
            },
            {
              icon: Award,
              title: "Transparent XAF Fees",
              desc: "Clear indicative clinical pricing upfront with zero hidden consultation surprises.",
            },
            {
              icon: HeartPulse,
              title: "Gentle Pain-Relief Focus",
              desc: "Modern local anesthesia and calm chairside care for adults and children alike.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5 px-4 py-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#0E2439]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6-Service Catalog */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              Clinical Services &amp; Indicative Fees
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0E2439] sm:text-4xl">
              Comprehensive Oral Care, Clearly Priced in XAF
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Select any clinical service below to pre-fill your appointment
              form with our official clinic fee schedule.
            </p>
          </div>
          <a
            href="#book"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] transition hover:text-[#0E2439]"
          >
            Jump to Booking Engine
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DENTAL_SERVICES.map((service) => {
            const isSelected = selectedService === service.title;
            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-200 ${
                  isSelected
                    ? "border-[#0F766E] ring-2 ring-[#0F766E]/15 shadow-md"
                    : "border-slate-200/90 hover:border-[#B98A42]/60 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0E2439]">
                      {service.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-[#B98A42]" />
                      {service.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-editorial text-xl font-semibold leading-snug text-[#0E2439]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {service.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2 text-xs font-medium text-slate-600"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Indicative Fee
                    </span>
                    <span className="font-editorial text-xl font-semibold text-[#0E2439]">
                      {formatXaf(service.feeXaf)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectServiceAndScroll(service.title)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                      isSelected
                        ? "bg-[#0E2439] text-white"
                        : "bg-[#0F766E] text-white hover:bg-[#0E2439]"
                    }`}
                  >
                    Book Service
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Care Room Showcase */}
      <section
        id="care-room"
        className="border-y border-slate-200/80 bg-white py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
              <img
                src="/images/care-room.jpg"
                alt="St. Pius Dental Clinic treatment suite and patient care room in Buea"
                className="h-[420px] w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-[#0E2439]/90 p-4 text-white backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AB6A]">
                  Clinical Environment
                </p>
                <p className="mt-1 text-sm text-slate-100">
                  Ergonomic dental treatment suite designed for calm,
                  stress-free consultations and procedures in Molyko.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              Inside St. Pius Dental Clinic
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0E2439] sm:text-4xl">
              Hospital-Complex Clinical Standards, Warm Community Care
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              As the dedicated dental wing affiliated with{" "}
              <strong className="font-semibold text-[#0E2439]">
                St. Pius International Community Reference Health Care Complex
              </strong>
              , our clinic combines rigorous medical hygiene with approachable,
              unhurried dental consultations for students, families, and
              professionals across Buea.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <Sparkles className="h-5 w-5 text-[#B98A42]" />
                <h3 className="mt-2.5 font-sans text-sm font-semibold text-[#0E2439]">
                  Modern Ultrasonic &amp; Restorative Suite
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Precision scaling, shade-matched composites, and enamel-safe
                  whitening in a bright, spotless suite.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <ShieldCheck className="h-5 w-5 text-[#0F766E]" />
                <h3 className="mt-2.5 font-sans text-sm font-semibold text-[#0E2439]">
                  Coordinated Medical Support
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Direct proximity to St. Pius Hospital on Mayor&apos;s Street
                  for seamless clinical peace of mind.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0E2439] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#0F766E]"
              >
                Reserve Your Treatment Slot
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={CLINIC_INFO.hospitalLineHref}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0E2439] hover:text-[#0F766E]"
              >
                <Phone className="h-4 w-4 text-[#B98A42]" />
                Hospital Complex: {CLINIC_INFO.hospitalLineDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Online Appointment Booking Engine (#book) */}
      <section id="book" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              Online Appointment Engine
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0E2439] sm:text-4xl">
              Book Your Dental Visit in Under 60 Seconds
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Choose your clinical service, preferred date, and time. Your
              appointment is recorded immediately in our clinic system with a
              trackable <strong className="text-[#0E2439]">SPD-2026-XXXX</strong>{" "}
              reference code.
            </p>

            {/* Live Selected Service Summary Card */}
            <div className="mt-6 rounded-2xl border border-[#0E2439]/10 bg-[#0E2439] p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4AB6A]">
                  Selected Clinical Service
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-teal-200">
                  {activeService.duration}
                </span>
              </div>
              <h3 className="mt-2 font-editorial text-xl font-semibold text-white">
                {activeService.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {activeService.summary}
              </p>
              <div className="mt-5 flex items-baseline justify-between border-t border-white/15 pt-4">
                <span className="text-xs text-slate-300">
                  Server-Verified Indicative Fee
                </span>
                <span className="font-editorial text-2xl font-semibold text-[#D4AB6A]">
                  {formatXaf(activeService.feeXaf)}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
              <p className="font-semibold text-[#0E2439]">
                Need urgent toothache relief today?
              </p>
              <p className="mt-1 leading-relaxed">
                Call or WhatsApp our direct dental desk at{" "}
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0F766E] underline"
                >
                  {CLINIC_INFO.whatsappDisplay}
                </a>{" "}
                for immediate same-day triage.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {createdBooking ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-xl border border-teal-200 bg-teal-50/70 p-5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0F766E]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                        Appointment Request Saved
                      </p>
                      <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#0E2439]">
                        Ref: {createdBooking.booking_code}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Thank you,{" "}
                        <strong className="text-[#0E2439]">
                          {createdBooking.customer_name}
                        </strong>
                        . Your slot has been logged at St. Pius Dental Clinic.
                      </p>
                    </div>
                  </div>

                  <dl className="grid gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Service
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0E2439]">
                        {createdBooking.selection_title}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Indicative Fee
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F766E]">
                        {formatXaf(createdBooking.total_xaf)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Scheduled Date &amp; Time
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0E2439]">
                        {createdBooking.scheduled_date} at{" "}
                        {createdBooking.scheduled_time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Patient Type
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0E2439]">
                        {createdBooking.patient_type}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppBookingUrl({
                        bookingCode: createdBooking.booking_code,
                        customerName: createdBooking.customer_name,
                        serviceTitle: createdBooking.selection_title,
                        scheduledDate: createdBooking.scheduled_date,
                        scheduledTime: createdBooking.scheduled_time,
                        totalXaf: createdBooking.total_xaf,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0E2439]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm via WhatsApp ({CLINIC_INFO.whatsappDisplay})
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        runLookup(createdBooking.booking_code);
                        document
                          .getElementById("track")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0E2439] transition hover:bg-slate-50"
                    >
                      <Search className="h-4 w-4 text-[#B98A42]" />
                      Track This Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => setCreatedBooking(null)}
                      className="text-xs font-semibold text-slate-500 underline hover:text-[#0E2439]"
                    >
                      Book Another Visit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Clinical Service *
                      </label>
                      <select
                        id="booking-service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                      >
                        {DENTAL_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title} — {formatXaf(svc.feeXaf)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Patient Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Ndi Clovis Tabi"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        WhatsApp / Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="patient@example.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-patient-type"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Patient Category *
                      </label>
                      <select
                        id="booking-patient-type"
                        value={patientType}
                        onChange={(e) => setPatientType(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                      >
                        {PATIENT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Preferred Time Slot *
                      </label>
                      <select
                        id="booking-time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Symptoms or Special Notes (Optional)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Mention any tooth sensitivity, swelling, allergies, or questions for the dentist..."
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                      />
                    </div>
                  </div>

                  {bookingError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={bookingSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0E2439] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Calendar className="h-4 w-4" />
                    {bookingSubmitting
                      ? "Saving Appointment..."
                      : `Confirm Appointment Request · ${formatXaf(activeService.feeXaf)}`}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Live Appointment Tracker (#track) */}
      <section
        id="track"
        className="border-y border-slate-200/80 bg-[#0E2439] py-16 text-white"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AB6A]">
              Live Appointment Tracker
            </span>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-white sm:text-4xl">
              Check Your Appointment Status Anytime
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Enter your St. Pius Dental Clinic reference code to view real-time
              confirmation status.
            </p>
          </div>

          <form
            onSubmit={handleLookupSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder="Enter reference code (e.g. SPD-2026-1901)"
                className="w-full rounded-xl border border-white/20 bg-white/10 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-400 outline-none backdrop-blur-sm transition focus:border-[#D4AB6A] focus:bg-white/15"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B98A42] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#D4AB6A] hover:text-[#0E2439] disabled:opacity-60"
            >
              {lookupLoading ? "Checking..." : "Check Status"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
            <span>Try sample reference:</span>
            <button
              type="button"
              onClick={() => runLookup(CLINIC_INFO.demoBookingCode)}
              className="rounded-full border border-[#D4AB6A]/40 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-[#E7C993] transition hover:bg-[#D4AB6A] hover:text-[#0E2439]"
            >
              {CLINIC_INFO.demoBookingCode}
            </button>
          </div>

          {lookupError && (
            <div className="mt-6 rounded-xl border border-rose-400/40 bg-rose-950/50 px-4 py-3 text-center text-xs font-medium text-rose-200">
              {lookupError}
            </div>
          )}

          {lookupResult && (
            <div className="mt-6 rounded-2xl border border-white/15 bg-white p-6 text-[#0E2439] shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                    Booking Reference
                  </span>
                  <h3 className="font-mono text-lg font-bold text-[#0E2439]">
                    {lookupResult.booking_code ?? lookupCode}
                  </h3>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold capitalize ${statusBadgeStyle(
                    lookupResult.status
                  )}`}
                >
                  {lookupResult.status ?? "pending"}
                </span>
              </div>

              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-xs text-slate-500">Patient</dt>
                  <dd className="mt-0.5 font-semibold text-[#0E2439]">
                    {lookupResult.customer_name ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Service</dt>
                  <dd className="mt-0.5 font-semibold text-[#0E2439]">
                    {lookupResult.selection_title ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Appointment</dt>
                  <dd className="mt-0.5 font-semibold text-[#0E2439]">
                    {lookupResult.scheduled_date ?? "—"} ·{" "}
                    {lookupResult.scheduled_time ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Indicative Fee</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F766E]">
                    {typeof lookupResult.total_xaf === "number"
                      ? formatXaf(lookupResult.total_xaf)
                      : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* Location & Inquiry Section (#contact) */}
      <section
        id="contact"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                Visit Us in Molyko, Buea
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0E2439] sm:text-4xl">
                Location &amp; Direct Clinic Desk
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Conveniently situated along Mayor&apos;s Street in Molyko, steps
                from St. Pius Hospital. Reach out with questions about
                procedures, family packages, or urgent care.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Clinic Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0E2439]">
                    {CLINIC_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    WhatsApp &amp; Direct Appointments
                  </p>
                  <a
                    href={CLINIC_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-sm font-semibold text-[#0F766E] hover:underline"
                  >
                    {CLINIC_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#B98A42]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Hospital Complex Line
                  </p>
                  <a
                    href={CLINIC_INFO.hospitalLineHref}
                    className="mt-0.5 block text-sm font-semibold text-[#0E2439] hover:text-[#0F766E]"
                  >
                    {CLINIC_INFO.hospitalLineDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#B98A42]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Clinic Email
                  </p>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="mt-0.5 block text-sm font-medium text-[#0E2439] hover:text-[#0F766E]"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Operating Hours
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                  {CLINIC_INFO.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-2">
                      <span className="font-medium text-[#0E2439]">
                        {h.days}
                      </span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h3 className="font-editorial text-2xl font-semibold text-[#0E2439]">
                Send an Inquiry to Reception
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Have a question about dental treatments, child visits, or
                referral care? Send us a message directly.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={inqName}
                      onChange={(e) => setInqName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={inqEmail}
                      onChange={(e) => setInqEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Subject *
                    </label>
                    <input
                      id="inq-subject"
                      type="text"
                      required
                      value={inqSubject}
                      onChange={(e) => setInqSubject(e.target.value)}
                      placeholder="e.g. Teeth Whitening Inquiry"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={inqMessage}
                    onChange={(e) => setInqMessage(e.target.value)}
                    placeholder="How can our dental team help you?"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0E2439] outline-none transition focus:border-[#0F766E] focus:bg-white focus:ring-2 focus:ring-[#0F766E]/15"
                  />
                </div>

                {inqError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    {inqError}
                  </div>
                )}

                {inqSuccess && (
                  <div className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-xs font-medium text-[#0F766E]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {inqSuccess}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={inqSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E2439] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {inqSubmitting ? "Sending Message..." : "Send Inquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#0E2439] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="font-editorial text-xl font-semibold text-white">
                St. Pius Dental Clinic
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {CLINIC_INFO.affiliation}. Mayor&apos;s Street, Molyko (near St.
                Pius Hospital), Buea, South West Region, Cameroon.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AB6A]">
                Direct Contacts
              </p>
              <ul className="mt-3 space-y-1.5 text-xs">
                <li>WhatsApp &amp; Appointments: {CLINIC_INFO.whatsappDisplay}</li>
                <li>Hospital Complex Line: {CLINIC_INFO.hospitalLineDisplay}</li>
                <li>Email: {CLINIC_INFO.email}</li>
              </ul>
            </div>
            <div className="flex flex-col items-start md:items-end">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AB6A]">
                Quick Links
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs">
                <a href="#services" className="hover:text-white">
                  Services
                </a>
                <a href="#book" className="hover:text-white">
                  Book Visit
                </a>
                <a href="#track" className="hover:text-white">
                  Track Status
                </a>
                <Link href="/admin" className="text-[#D4AB6A] hover:underline">
                  Clinic Portal
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} St. Pius Dental Clinic · Molyko, Buea.
            All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with St. Pius Dental Clinic on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#0F766E] px-4 py-3 text-xs font-semibold text-white shadow-xl ring-2 ring-white/80 transition hover:scale-105 hover:bg-[#0E2439]"
      >
        <MessageCircle className="h-4 w-4 text-[#D4AB6A]" />
        <span className="hidden sm:inline">WhatsApp Clinic</span>
      </a>
    </div>
  );
}
