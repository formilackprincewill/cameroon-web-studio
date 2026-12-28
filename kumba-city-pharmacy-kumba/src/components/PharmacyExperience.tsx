"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Baby,
  BadgeCheck,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  FileText,
  GraduationCap,
  HeartPulse,
  MapPin,
  MessageSquare,
  Phone,
  Pill,
  Plus,
  Search,
  ShieldCheck,
  Stethoscope,
  Thermometer,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  CONSULTATION_TOPICS,
  SAMPLE_TRACKING_CODE,
  buildPhoneHref,
  formatXaf,
  type CatalogCategoryId,
  type CatalogItem,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  record_kind: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url?: string;
}

interface LookupRecord {
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const TIME_WINDOWS = [
  "08:00 – 10:00 (Morning)",
  "10:00 – 13:00 (Midday)",
  "13:00 – 16:00 (Afternoon)",
  "16:00 – 19:30 (Evening)",
];

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60_000);
  return local.toISOString().slice(0, 10);
}

function getCategoryIcon(id: CatalogCategoryId) {
  switch (id) {
    case "prescription-refills":
      return Pill;
    case "campus-kits":
      return GraduationCap;
    case "maternal-pediatric":
      return Baby;
    case "chronic-screening":
      return HeartPulse;
  }
}

function getBadgeStyle(badge: CatalogItem["badge"]): string {
  switch (badge) {
    case "Rx Required":
      return "bg-[#0F5132]/10 text-[#0F5132] border-[#0F5132]/20";
    case "Campus Pack":
      return "bg-[#0EA5A4]/12 text-[#0E7490] border-[#0EA5A4]/25";
    case "In-Pharmacy":
      return "bg-amber-50 text-amber-800 border-amber-200";
    default:
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
  }
}

function getStatusStepIndex(status: string): number {
  switch (status.toLowerCase()) {
    case "confirmed":
      return 1;
    case "ready":
      return 2;
    case "completed":
      return 3;
    case "cancelled":
      return -1;
    default:
      return 0;
  }
}

export function PharmacyExperience() {
  // Catalog tab state
  const [activeCategory, setActiveCategory] = useState<CatalogCategoryId>(
    "prescription-refills"
  );

  // Reserve / Consult form state
  const [bookingMode, setBookingMode] = useState<
    "prescription" | "consultation"
  >("prescription");
  const [selectedItemId, setSelectedItemId] = useState<string>(
    "rx-hypertension-30d"
  );
  const [medicationName, setMedicationName] = useState<string>(
    "Hypertension 30-Day Refill Pack"
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [fulfillmentMode, setFulfillmentMode] = useState<
    "counter_pickup" | "express_campus_pickup" | "clinic_courier"
  >("counter_pickup");
  const [hasPrescription, setHasPrescription] = useState<boolean>(true);
  const [consultationTopic, setConsultationTopic] = useState<string>(
    CONSULTATION_TOPICS[0].id
  );
  const [patientAgeGroup, setPatientAgeGroup] = useState<
    "student" | "adult" | "child" | "senior" | "maternal"
  >("student");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState<string>(TIME_WINDOWS[1]);
  const [notes, setNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  // Live tracker state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupRecord, setLookupRecord] = useState<LookupRecord | null>(null);

  // Stock & clinic supply inquiry state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqType, setInqType] = useState<
    | "Stock Availability Check"
    | "HTTTC / School First-Aid Supply"
    | "Local Clinic Bulk Order"
    | "Prescription Transfer Question"
  >("Stock Availability Check");
  const [inqOrg, setInqOrg] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const visibleItems = CATALOG_ITEMS.filter(
    (item) => item.category === activeCategory
  );
  const activeCategoryMeta =
    CATALOG_CATEGORIES.find((c) => c.id === activeCategory) ??
    CATALOG_CATEGORIES[0];

  function handleSelectCatalogItem(item: CatalogItem) {
    setConfirmation(null);
    setBookingError(null);
    if (item.bookingKind === "consultation") {
      setBookingMode("consultation");
      const matchingTopic = CONSULTATION_TOPICS.find((t) =>
        item.name.toLowerCase().includes("malaria")
          ? t.id === "malaria-rdt-review"
          : t.id === "bp-glucose-screening"
      );
      if (matchingTopic) setConsultationTopic(matchingTopic.id);
    } else {
      setBookingMode("prescription");
      setSelectedItemId(item.id);
      setMedicationName(item.name);
      setQuantity(1);
      setHasPrescription(item.badge === "Rx Required");
    }
    const el = document.getElementById("reserve");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    setBookingLoading(true);
    setBookingError(null);
    setConfirmation(null);

    const payload =
      bookingMode === "prescription"
        ? {
            record_kind: "prescription" as const,
            item_id: selectedItemId || undefined,
            medication_name: medicationName,
            quantity,
            fulfillment_mode: fulfillmentMode,
            has_prescription: hasPrescription,
            customer_name: customerName,
            customer_phone: customerPhone,
            customer_email: customerEmail,
            scheduled_date: scheduledDate,
            scheduled_time: scheduledTime,
            notes,
          }
        : {
            record_kind: "consultation" as const,
            consultation_topic: consultationTopic,
            patient_age_group: patientAgeGroup,
            customer_name: customerName,
            customer_phone: customerPhone,
            customer_email: customerEmail,
            scheduled_date: scheduledDate,
            scheduled_time: scheduledTime,
            notes,
          };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setBookingError(
          json.error || "Please verify your details and try again."
        );
        return;
      }
      setConfirmation(json);
      setNotes("");
    } catch {
      setBookingError(
        "Could not reach the pharmacy desk right now. Please call +237 2 33 35 45 82."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  async function runLookup(codeToCheck: string) {
    const clean = codeToCheck.trim().toUpperCase();
    if (!clean) {
      setLookupError("Please enter a refill or consultation code.");
      return;
    }
    setLookupCode(clean);
    setLookupLoading(true);
    setLookupError(null);
    setLookupRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setLookupError(
          json.error || `No pharmacy record found for "${clean}".`
        );
        return;
      }
      setLookupRecord(json.record);
    } catch {
      setLookupError("Unable to reach the tracking server. Please retry.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleLookupSubmit(e: FormEvent) {
    e.preventDefault();
    await runLookup(lookupCode);
  }

  async function handleInquirySubmit(e: FormEvent) {
    e.preventDefault();
    setInqLoading(true);
    setInqError(null);
    setInqSuccess(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inqName,
          customer_phone: inqPhone,
          customer_email: inqEmail,
          inquiry_type: inqType,
          organization: inqOrg,
          message: inqMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInqError(
          json.error || "Please complete all required inquiry fields."
        );
        return;
      }
      setInqSuccess(
        json.message ||
          "Thank you! Our pharmacist will respond with stock availability shortly."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqOrg("");
      setInqMessage("");
    } catch {
      setInqError(
        "Network error sending inquiry. Please call +237 2 33 35 45 82."
      );
    } finally {
      setInqLoading(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  }

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#DCE5DF] bg-[#F9FBF9]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#E8F3EC]/70 to-transparent" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F5132]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F5132] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#0EA5A4]" />
              Licensed Community Pharmacy · Near HTTTC Baduma, Kumba
            </div>

            <h1 className="font-serif-editorial mt-6 text-4xl leading-[1.08] font-medium tracking-tight text-[#111827] sm:text-5xl lg:text-[3.45rem]">
              Genuine medicines &amp; calm pharmacist guidance, right beside{" "}
              <span className="italic text-[#0F5132]">HTTTC Baduma.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Serving students, Kumba families, and neighborhood clinics across
              Meme Division with Ministry-verified prescriptions, practical
              campus first-aid kits, maternal care, and private blood-pressure
              &amp; malaria screening.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#reserve"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F5132] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0A3B24]"
              >
                Reserve Prescription / Pickup
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#tracker"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DF] bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] transition hover:border-[#0F5132] hover:text-[#0F5132]"
              >
                <Search className="h-4 w-4 text-[#0EA5A4]" />
                Track Refill Status
              </a>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 border-t border-[#DCE5DF] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5132]">
                  Dispensing Hours
                </p>
                <p className="mt-1 text-sm font-medium text-[#111827]">
                  Mon – Sat · 07:30 – 20:30
                </p>
                <p className="text-xs text-[#4B5563]">Sun · 09:00 – 18:00</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5132]">
                  Direct Desk Line
                </p>
                <a
                  href={buildPhoneHref()}
                  className="mt-1 block text-sm font-semibold text-[#111827] hover:text-[#0F5132]"
                >
                  {BUSINESS_PHONE}
                </a>
                <p className="text-xs text-[#4B5563]">Pharmacist on duty</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5132]">
                  Landmark
                </p>
                <p className="mt-1 text-sm font-medium text-[#111827]">
                  Near HTTTC Baduma
                </p>
                <p className="text-xs text-[#4B5563]">Kumba, South West</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-[#DCE5DF] bg-white p-2.5 shadow-xl shadow-[#0F5132]/8">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#E8F3EC]">
                  <img
                    src="/images/hero.jpg"
                    alt="Kumba City Pharmacy dispensary near HTTTC Baduma, Kumba"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A3B24]/60 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3">
                    <div className="rounded-2xl border border-white/25 bg-[#0F5132]/88 px-4 py-3 text-white backdrop-blur-md">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#99F6E4]">
                        Batch-Verified Supply
                      </p>
                      <p className="mt-0.5 text-sm font-medium">
                        Cold-chain &amp; licensed dispensing counter
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/95 px-3.5 py-2.5 text-xs font-semibold text-[#111827] shadow-md backdrop-blur-md">
                      <span className="inline-flex items-center gap-1.5 text-[#0F5132]">
                        <BadgeCheck className="h-4 w-4 text-[#0EA5A4]" />
                        2 mins from HTTTC Gate
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLINICAL STANDARDS BAND */}
      <section className="border-b border-[#DCE5DF] bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: ShieldCheck,
              title: "Genuine Licensed Stock",
              body: "Sourced strictly through approved Cameroon pharmaceutical wholesalers with verified batch expiry.",
            },
            {
              icon: GraduationCap,
              title: "HTTTC Baduma Ready",
              body: "Student-friendly pricing on first-aid packs, malaria defense, and fast counter pickup between lectures.",
            },
            {
              icon: Stethoscope,
              title: "Private Counseling",
              body: "Clear dosage explanations, drug-interaction checks, and confidential maternal or chronic care guidance.",
            },
            {
              icon: Thermometer,
              title: "Cold-Chain Monitored",
              body: "Temperature-controlled storage for insulin, pediatric syrups, and heat-sensitive diagnostics.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-3.5 rounded-2xl border border-[#DCE5DF]/80 bg-[#F9FBF9] p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F3EC] text-[#0F5132]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#111827]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE 4-TAB PHARMACY CATALOG */}
      <section id="catalog" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5A4]">
                Transparent Guide Pricing · XAF
              </p>
              <h2 className="font-serif-editorial mt-2 text-3xl font-medium tracking-tight text-[#111827] sm:text-4xl">
                Pharmacy Catalog &amp; In-Store Services
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                Browse our most requested refills, student campus health kits,
                family essentials, and rapid screening checks. Select any item
                to pre-fill your pickup reserve or pharmacist consultation.
              </p>
            </div>
            <p className="text-xs text-[#4B5563] md:max-w-xs md:text-right">
              Guide prices in XAF. Prescription-only medicines require a valid
              clinician prescription at counter dispensing.
            </p>
          </div>

          {/* 4 Interactive Tabs */}
          <div
            role="tablist"
            aria-label="Pharmacy catalog categories"
            className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
          >
            {CATALOG_CATEGORIES.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition ${
                    active
                      ? "border-[#0F5132] bg-[#0F5132] text-white shadow-md shadow-[#0F5132]/15"
                      : "border-[#DCE5DF] bg-white text-[#111827] hover:border-[#0F5132]/50 hover:bg-[#E8F3EC]/40"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      active
                        ? "bg-white/15 text-[#99F6E4]"
                        : "bg-[#E8F3EC] text-[#0F5132]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block truncate text-sm font-semibold">
                      {cat.label}
                    </span>
                    <span
                      className={`block truncate text-[11px] ${
                        active ? "text-white/80" : "text-[#4B5563]"
                      }`}
                    >
                      {cat.eyebrow}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Category Description Banner */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCE5DF] bg-white px-5 py-4">
            <p className="text-sm text-[#374151]">
              <strong className="font-semibold text-[#0F5132]">
                {activeCategoryMeta.label}:
              </strong>{" "}
              {activeCategoryMeta.description}
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F7] px-3 py-1 text-xs font-semibold text-[#0E7490]">
              <Activity className="h-3.5 w-3.5" />
              {visibleItems.length} Featured Options
            </span>
          </div>

          {/* Catalog Cards */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#DCE5DF] bg-white p-6 transition hover:border-[#0F5132]/45 hover:shadow-md hover:shadow-[#0F5132]/6"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getBadgeStyle(
                        item.badge
                      )}`}
                    >
                      {item.badge}
                    </span>
                    <span className="text-xs font-medium text-[#0EA5A4]">
                      {item.availability}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial mt-3 text-xl font-medium text-[#111827]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#0F5132]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#DCE5DF]/80 pt-4">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[#6B7280]">
                      Guide Price
                    </span>
                    <span className="text-lg font-bold text-[#111827]">
                      {formatXaf(item.priceXaf)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectCatalogItem(item)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-4 py-2 text-xs font-semibold text-[#0F5132] transition group-hover:bg-[#0F5132] group-hover:text-white"
                  >
                    {item.bookingKind === "consultation"
                      ? "Book Screening"
                      : "Reserve for Pickup"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVE / CONSULTATION + LIVE TRACKER */}
      <section
        id="reserve"
        className="border-y border-[#DCE5DF] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Online Prescription Reserve & Pharmacist Consultation Form */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5A4]">
              Skip the Counter Wait
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-medium text-[#111827]">
              Reserve Prescription Pickup or Book a Pharmacist
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Submit your refill, student health kit, or private screening
              request. We generate a live tracking code (
              <span className="font-mono font-semibold text-[#0F5132]">
                KCP-2026-XXXX
              </span>
              ) immediately.
            </p>

            {/* Mode Toggle */}
            <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-[#DCE5DF] bg-[#F9FBF9] p-1.5">
              <button
                type="button"
                onClick={() => {
                  setBookingMode("prescription");
                  setBookingError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  bookingMode === "prescription"
                    ? "bg-[#0F5132] text-white shadow-xs"
                    : "text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                <Pill className="h-4 w-4" />
                Prescription / Kit Reserve
              </button>
              <button
                type="button"
                onClick={() => {
                  setBookingMode("consultation");
                  setBookingError(null);
                }}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  bookingMode === "consultation"
                    ? "bg-[#0F5132] text-white shadow-xs"
                    : "text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                <Stethoscope className="h-4 w-4" />
                Pharmacist Consultation
              </button>
            </div>

            {confirmation ? (
              <div className="mt-6 rounded-2xl border border-[#0F5132]/25 bg-[#E8F3EC]/65 p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F5132] text-white">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F5132]">
                      Request Saved to Dispensing Queue
                    </p>
                    <h3 className="font-serif-editorial mt-1 text-2xl font-medium text-[#111827]">
                      Reference:{" "}
                      <span className="font-mono font-bold text-[#0F5132]">
                        {confirmation.reference_code}
                      </span>
                    </h3>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 rounded-xl bg-white p-4 text-sm text-[#374151]">
                  <p>
                    <strong className="text-[#111827]">Summary:</strong>{" "}
                    {confirmation.summary}
                  </p>
                  <p>
                    <strong className="text-[#111827]">Pickup / Visit:</strong>{" "}
                    {confirmation.scheduled_date} ·{" "}
                    {confirmation.scheduled_time}
                  </p>
                  {confirmation.total_xaf > 0 && (
                    <p>
                      <strong className="text-[#111827]">Guide Total:</strong>{" "}
                      {formatXaf(confirmation.total_xaf)}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmation.reference_code)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE5DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#0F5132]"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0F5132]" />
                        Copied Code
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#0EA5A4]" />
                        Copy Reference
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      void runLookup(confirmation.reference_code);
                      const el = document.getElementById("tracker");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F5132] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0A3B24]"
                  >
                    <Search className="h-3.5 w-3.5" />
                    Track Status Live
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-xl px-3 py-2.5 text-xs font-semibold text-[#0F5132] hover:underline"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleBookingSubmit}
                className="mt-6 space-y-4 rounded-2xl border border-[#DCE5DF] bg-[#F9FBF9] p-6"
              >
                {bookingMode === "prescription" ? (
                  <>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="med-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                        >
                          Medication, Refill or Kit Name *
                        </label>
                        <input
                          id="med-name"
                          type="text"
                          required
                          value={medicationName}
                          onChange={(e) => {
                            setMedicationName(e.target.value);
                            setSelectedItemId("");
                          }}
                          placeholder="e.g. Amlodipine 5mg refill or HTTTC First-Aid Box"
                          className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132] focus:ring-2 focus:ring-[#0F5132]/15"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="med-qty"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                        >
                          Packs / Qty
                        </label>
                        <input
                          id="med-qty"
                          type="number"
                          min={1}
                          max={20}
                          value={quantity}
                          onChange={(e) =>
                            setQuantity(
                              Math.max(1, Math.min(20, Number(e.target.value) || 1))
                            )
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fulfillment"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                        >
                          Pickup / Dispatch Option
                        </label>
                        <select
                          id="fulfillment"
                          value={fulfillmentMode}
                          onChange={(e) =>
                            setFulfillmentMode(
                              e.target.value as
                                | "counter_pickup"
                                | "express_campus_pickup"
                                | "clinic_courier"
                            )
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                        >
                          <option value="counter_pickup">
                            Pharmacy Counter Pickup (Near HTTTC)
                          </option>
                          <option value="express_campus_pickup">
                            HTTTC Baduma Express Student Pickup
                          </option>
                          <option value="clinic_courier">
                            Kumba Local Clinic / Home Dispatch
                          </option>
                        </select>
                      </div>

                      <div className="flex items-end pb-1">
                        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-xs font-medium text-[#374151] w-full">
                          <input
                            type="checkbox"
                            checked={hasPrescription}
                            onChange={(e) =>
                              setHasPrescription(e.target.checked)
                            }
                            className="h-4 w-4 rounded accent-[#0F5132]"
                          />
                          I will bring my doctor&apos;s prescription slip
                        </label>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-topic"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                      >
                        Screening or Counseling Service *
                      </label>
                      <select
                        id="consult-topic"
                        value={consultationTopic}
                        onChange={(e) => setConsultationTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                      >
                        {CONSULTATION_TOPICS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label} ({formatXaf(t.priceXaf)})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="patient-group"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                      >
                        Patient Category
                      </label>
                      <select
                        id="patient-group"
                        value={patientAgeGroup}
                        onChange={(e) =>
                          setPatientAgeGroup(
                            e.target.value as
                              | "student"
                              | "adult"
                              | "child"
                              | "senior"
                              | "maternal"
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                      >
                        <option value="student">HTTTC / University Student</option>
                        <option value="adult">Adult Patient</option>
                        <option value="maternal">Expectant / New Mother</option>
                        <option value="child">Pediatric / Child</option>
                        <option value="senior">Senior / Chronic Care</option>
                      </select>
                    </div>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bk-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                    >
                      Patient / Full Name *
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ndi Carine"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="bk-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="bk-date"
                      type="date"
                      required
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-time"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                    >
                      Pickup / Visit Window *
                    </label>
                    <select
                      id="bk-time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                    >
                      {TIME_WINDOWS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="bk-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@email.com"
                      className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bk-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                  >
                    Dosage, Allergies or Special Notes (Optional)
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Prefer morning pickup before 09:00 class at HTTTC, allergic to penicillin..."
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132]"
                  />
                </div>

                {bookingError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F5132] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0A3B24] disabled:opacity-60"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  {bookingLoading
                    ? "Submitting to Pharmacy Desk..."
                    : bookingMode === "prescription"
                      ? "Reserve Prescription / Kit Now"
                      : "Book Pharmacist Consultation"}
                </button>
              </form>
            )}
          </div>

          {/* Right: Live Order / Refill Status Tracker */}
          <div id="tracker" className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#DCE5DF] bg-[#0F5132] p-6 text-white shadow-xl shadow-[#0F5132]/12 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-[#99F6E4]">
                <Clock className="h-3.5 w-3.5" />
                Real-Time Dispensing Status
              </div>
              <h2 className="font-serif-editorial mt-3 text-2xl font-medium sm:text-3xl">
                Track Your Refill or Consultation
              </h2>
              <p className="mt-2 text-sm text-white/80">
                Enter your Kumba City Pharmacy code to see if your prescription
                is verified and ready at the counter near HTTTC Baduma.
              </p>

              <form onSubmit={handleLookupSubmit} className="mt-5 space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={lookupCode}
                    onChange={(e) => setLookupCode(e.target.value)}
                    placeholder={`e.g. ${SAMPLE_TRACKING_CODE}`}
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-mono text-sm uppercase tracking-wider text-white placeholder:text-white/55 outline-none focus:border-[#99F6E4] focus:bg-white/15"
                  />
                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="shrink-0 rounded-xl bg-[#0EA5A4] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0C8E8D] disabled:opacity-60"
                  >
                    {lookupLoading ? "..." : "Track"}
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-white/75">
                  <span>Want to preview a live refill?</span>
                  <button
                    type="button"
                    onClick={() => void runLookup(SAMPLE_TRACKING_CODE)}
                    className="font-mono font-semibold text-[#99F6E4] underline underline-offset-4 hover:text-white"
                  >
                    Try {SAMPLE_TRACKING_CODE}
                  </button>
                </div>
              </form>

              {lookupError && (
                <div className="mt-5 rounded-xl border border-rose-300/35 bg-rose-950/40 px-4 py-3 text-xs text-rose-100">
                  {lookupError}
                </div>
              )}

              {lookupRecord && (
                <div className="mt-6 rounded-2xl bg-white p-5 text-[#111827]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE5DF] pb-3">
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                        Reference Code
                      </span>
                      <span className="font-mono text-base font-bold text-[#0F5132]">
                        {lookupRecord.reference_code}
                      </span>
                    </div>
                    <span className="rounded-full bg-[#E8F3EC] px-3 py-1 text-xs font-semibold capitalize text-[#0F5132]">
                      {lookupRecord.status}
                    </span>
                  </div>

                  {/* Step Indicator */}
                  {getStatusStepIndex(lookupRecord.status) >= 0 && (
                    <div className="mt-4 grid grid-cols-4 gap-1.5">
                      {["Received", "Verified", "Ready", "Dispensed"].map(
                        (label, idx) => {
                          const current = getStatusStepIndex(
                            lookupRecord.status
                          );
                          const active = idx <= current;
                          return (
                            <div key={label} className="text-center">
                              <div
                                className={`h-1.5 rounded-full ${
                                  active ? "bg-[#0EA5A4]" : "bg-[#DCE5DF]"
                                }`}
                              />
                              <span
                                className={`mt-1.5 block text-[10px] font-semibold ${
                                  active ? "text-[#0F5132]" : "text-[#9CA3AF]"
                                }`}
                              >
                                {label}
                              </span>
                            </div>
                          );
                        }
                      )}
                    </div>
                  )}

                  <div className="mt-4 space-y-2 text-xs text-[#374151]">
                    {lookupRecord.customer_name && (
                      <p>
                        <strong className="text-[#111827]">Patient:</strong>{" "}
                        {lookupRecord.customer_name}
                      </p>
                    )}
                    {lookupRecord.summary && (
                      <p>
                        <strong className="text-[#111827]">Order:</strong>{" "}
                        {lookupRecord.summary}
                      </p>
                    )}
                    {lookupRecord.scheduled_date && (
                      <p className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#0EA5A4]" />
                        <span>
                          {lookupRecord.scheduled_date}
                          {lookupRecord.scheduled_time
                            ? ` · ${lookupRecord.scheduled_time}`
                            : ""}
                        </span>
                      </p>
                    )}
                    {typeof lookupRecord.total_xaf === "number" &&
                      lookupRecord.total_xaf > 0 && (
                        <p className="pt-1 text-sm font-bold text-[#0F5132]">
                          Guide Total: {formatXaf(lookupRecord.total_xaf)}
                        </p>
                      )}
                  </div>
                </div>
              )}

              <div className="mt-6 rounded-2xl border border-white/15 bg-white/8 p-4 text-xs leading-relaxed text-white/85">
                <p className="font-semibold text-white">
                  Urgent Medication Question?
                </p>
                <p className="mt-1">
                  Speak directly with our duty pharmacist at{" "}
                  <a
                    href={buildPhoneHref()}
                    className="font-semibold text-[#99F6E4] underline underline-offset-2"
                  >
                    {BUSINESS_PHONE}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STOCK AVAILABILITY & SCHOOL / CLINIC SUPPLY INQUIRY */}
      <section id="supply" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5A4]">
              Institutional &amp; Stock Desk
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-medium text-[#111827]">
              Stock Availability &amp; School / Clinic Supply
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Need to verify a specialist prescription before travelling to
              Baduma, or restock first-aid boxes for HTTTC departments,
              secondary schools, hostels, or local clinics in Kumba? Send us a
              direct note.
            </p>

            <div className="mt-6 space-y-4 rounded-2xl border border-[#DCE5DF] bg-white p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5132]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111827]">
                    Pharmacy Location
                  </h3>
                  <p className="mt-0.5 text-sm text-[#4B5563]">
                    {BUSINESS_LOCATION}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0EA5A4]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111827]">
                    Telephone
                  </h3>
                  <a
                    href={buildPhoneHref()}
                    className="mt-0.5 block text-sm font-semibold text-[#0F5132] hover:underline"
                  >
                    {BUSINESS_PHONE}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5132]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111827]">
                    Campus &amp; Clinic Accounts
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">
                    Itemized pro-forma receipts available for HTTTC student
                    associations, schools, NGOs, and health posts in Meme
                    Division.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleInquirySubmit}
              className="space-y-4 rounded-3xl border border-[#DCE5DF] bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center gap-2.5 border-b border-[#DCE5DF] pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F7F7] text-[#0E7490]">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#111827]">
                    Send a Stock or Bulk Supply Inquiry
                  </h3>
                  <p className="text-xs text-[#4B5563]">
                    Replies typically within 30 minutes during dispensing hours.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={inqName}
                    onChange={(e) => setInqName(e.target.value)}
                    placeholder="e.g. Dr. Ebai / Student Rep"
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={inqPhone}
                    onChange={(e) => setInqPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="inq-type"
                    value={inqType}
                    onChange={(e) =>
                      setInqType(
                        e.target.value as
                          | "Stock Availability Check"
                          | "HTTTC / School First-Aid Supply"
                          | "Local Clinic Bulk Order"
                          | "Prescription Transfer Question"
                      )
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132] focus:bg-white"
                  >
                    <option value="Stock Availability Check">
                      Stock Availability Check
                    </option>
                    <option value="HTTTC / School First-Aid Supply">
                      HTTTC / School First-Aid Supply
                    </option>
                    <option value="Local Clinic Bulk Order">
                      Local Clinic Bulk Order
                    </option>
                    <option value="Prescription Transfer Question">
                      Prescription Transfer Question
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="inq-org"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                  >
                    School / Clinic / Hostel (Optional)
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={inqOrg}
                    onChange={(e) => setInqOrg(e.target.value)}
                    placeholder="e.g. HTTTC Baduma Dept / Clinic"
                    className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                >
                  Email (Optional)
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={inqEmail}
                  onChange={(e) => setInqEmail(e.target.value)}
                  placeholder="contact@institution.cm"
                  className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-msg"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#374151]"
                >
                  Medicines, Kits or Quantities Needed *
                </label>
                <textarea
                  id="inq-msg"
                  rows={3}
                  required
                  value={inqMessage}
                  onChange={(e) => setInqMessage(e.target.value)}
                  placeholder="List the medicine name/strength or first-aid kit quantities you want us to check..."
                  className="mt-1.5 w-full rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#0F5132] focus:bg-white"
                />
              </div>

              {inqError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {inqError}
                </div>
              )}

              {inqSuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-[#BBF7D0] bg-[#E8F3EC] px-4 py-3 text-xs font-semibold text-[#0F5132]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {inqSuccess}
                </div>
              )}

              <button
                type="submit"
                disabled={inqLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0F5132] disabled:opacity-60"
              >
                <FileText className="h-4 w-4" />
                {inqLoading ? "Sending Inquiry..." : "Submit Stock & Supply Inquiry"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#DCE5DF] bg-[#0A3B24] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 text-[#99F6E4]">
                  <Plus className="h-5 w-5 stroke-[2.75]" />
                </div>
                <span className="font-serif-editorial text-xl font-medium">
                  {BUSINESS_NAME}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/75">
                Accessible, trustworthy community pharmacy serving HTTTC Baduma,
                Kumba families, and local clinics with licensed medicines and
                attentive care.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#99F6E4]">
                Visit &amp; Contact
              </h3>
              <p className="mt-3 text-sm text-white/85">{BUSINESS_LOCATION}</p>
              <a
                href={buildPhoneHref()}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#99F6E4]"
              >
                <Phone className="h-4 w-4 text-[#0EA5A4]" />
                {BUSINESS_PHONE}
              </a>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#99F6E4]">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                <li>
                  <a href="#catalog" className="hover:text-white">
                    Pharmacy Catalog
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="hover:text-white">
                    Reserve Prescription / Consultation
                  </a>
                </li>
                <li>
                  <a href="#tracker" className="hover:text-white">
                    Track Refill Status ({SAMPLE_TRACKING_CODE})
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#99F6E4] hover:text-white"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Staff Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights
              reserved.
            </p>
            <p>
              Always consult a licensed pharmacist or physician before starting
              prescription medication.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
