"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  Baby,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Loader2,
  MessageCircle,
  Minus,
  Pill,
  Plus,
  ShoppingBag,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  CONSULTATION_SERVICES,
  formatXaf,
  getCatalogItemById,
  LEAD_PHARMACIST,
  type CatalogCategoryId,
} from "@/lib/catalog";

interface BookingResponse {
  ok: boolean;
  reference_code?: string;
  record_kind?: string;
  status?: string;
  total_xaf?: number;
  summary?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  whatsapp_url?: string;
  error?: string;
}

const CATEGORY_ICONS: Record<CatalogCategoryId, typeof Pill> = {
  prescriptions: Pill,
  maternal_baby: Baby,
  screening: Activity,
  vitamins_dermo: Sparkles,
};

const TIME_SLOTS = [
  "08:00 – 10:00",
  "10:00 – 12:30",
  "12:30 – 15:00",
  "15:00 – 17:30",
  "17:30 – 20:30",
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function PharmacyExperienceClient() {
  const [activeCategory, setActiveCategory] =
    useState<CatalogCategoryId>("prescriptions");
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [formMode, setFormMode] = useState<"refill" | "consultation">("refill");

  // Shared form fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState(TIME_SLOTS[1]);
  const [notes, setNotes] = useState("");

  // Refill-specific fields
  const [fulfillmentMode, setFulfillmentMode] = useState<
    "counter_pickup" | "molyko_delivery"
  >("counter_pickup");
  const [prescriptionDetails, setPrescriptionDetails] = useState("");

  // Consultation-specific fields
  const [serviceId, setServiceId] = useState(
    CONSULTATION_SERVICES[0]?.id ?? "scr-bp-glucose"
  );
  const [patientAgeGroup, setPatientAgeGroup] = useState<
    "Adult" | "Pediatric / Child" | "Maternal / Prenatal" | "Senior (60+)"
  >("Adult");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingResponse | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(
    () => CATALOG_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => CATALOG_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const basketLines = useMemo(() => {
    return Object.entries(basket)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = getCatalogItemById(id);
        return item ? { item, quantity } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [basket]);

  const basketTotalXaf = useMemo(
    () =>
      basketLines.reduce(
        (sum, line) => sum + line.item.priceXaf * line.quantity,
        0
      ),
    [basketLines]
  );

  const selectedConsultation = useMemo(
    () => CONSULTATION_SERVICES.find((s) => s.id === serviceId),
    [serviceId]
  );

  function updateQuantity(itemId: string, delta: number) {
    setBasket((prev) => {
      const nextQty = Math.max(0, Math.min(20, (prev[itemId] ?? 0) + delta));
      const updated = { ...prev };
      if (nextQty === 0) {
        delete updated[itemId];
      } else {
        updated[itemId] = nextQty;
      }
      return updated;
    });
  }

  function handleSelectConsultation(itemId: string) {
    setServiceId(itemId);
    setFormMode("consultation");
    const target = document.getElementById("order-desk");
    target?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in some contexts
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const payload =
        formMode === "refill"
          ? {
              record_kind: "refill" as const,
              fulfillment_mode: fulfillmentMode,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              prescription_details: prescriptionDetails,
              items: basketLines.map((line) => ({
                id: line.item.id,
                quantity: line.quantity,
              })),
              notes,
            }
          : {
              record_kind: "consultation" as const,
              service_id: serviceId,
              patient_age_group: patientAgeGroup,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as BookingResponse;
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Please check your form details and try submitting again."
        );
        return;
      }

      setConfirmation(data);
      if (formMode === "refill") {
        setBasket({});
        setPrescriptionDetails("");
      }
      setNotes("");
    } catch {
      setErrorMsg(
        "Network error while reaching the pharmacy desk. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Interactive Healthcare Catalog */}
      <section id="catalog" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#065F46]">
                Clinical Dispensing &amp; Wellness Catalog
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
                Transparent guide prices for Molyko families &amp; patients.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Browse our core pharmacy departments below. Add wellness or
                refill items to your pickup basket, or book a walk-in blood
                pressure, glucose, or pharmacist review directly.
              </p>
            </div>

            {basketLines.length > 0 && (
              <a
                href="#order-desk"
                onClick={() => setFormMode("refill")}
                className="inline-flex items-center gap-3 self-start rounded-xl border border-[#065F46]/25 bg-emerald-50 px-4 py-3 text-sm font-semibold text-[#065F46] transition hover:bg-emerald-100 md:self-auto"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {basketLines.reduce((acc, l) => acc + l.quantity, 0)} item(s)
                  · {formatXaf(basketTotalXaf)}
                </span>
              </a>
            )}
          </div>

          {/* 4 Category Tabs */}
          <div className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {CATALOG_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition ${
                    isActive
                      ? "border-[#065F46] bg-[#065F46] text-white shadow-md shadow-emerald-950/15"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#065F46]/40 hover:bg-emerald-50/40"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${
                      isActive ? "text-[#10B981]" : "text-[#065F46]"
                    }`}
                  />
                  <span className="text-xs font-semibold leading-snug sm:text-sm">
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>

          {activeCategoryMeta && (
            <p className="mt-5 text-sm text-slate-600">
              {activeCategoryMeta.description}
            </p>
          )}

          {/* Items Grid */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {visibleItems.map((item) => {
              const qty = basket[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:border-[#065F46]/35 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-xl font-semibold text-[#0F172A]">
                            {item.name}
                          </h3>
                          {item.badge && (
                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#065F46]">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    {item.prescriptionNote && (
                      <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                        <ClipboardList className="h-3.5 w-3.5" />
                        {item.prescriptionNote}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-lg font-bold text-[#0F172A]">
                        {formatXaf(item.priceXaf)}
                      </p>
                      <p className="text-xs text-slate-500">{item.unitLabel}</p>
                    </div>

                    {item.recordKind === "consultation" ? (
                      <button
                        type="button"
                        onClick={() => handleSelectConsultation(item.id)}
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-bold text-[#065F46] transition hover:bg-[#065F46] hover:text-white"
                      >
                        <Stethoscope className="h-4 w-4" />
                        Book Slot
                      </button>
                    ) : qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          updateQuantity(item.id, 1);
                          setFormMode("refill");
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#065F46]/30 bg-white px-4 py-2 text-xs font-bold text-[#065F46] transition hover:bg-[#065F46] hover:text-white"
                      >
                        <Plus className="h-4 w-4" />
                        Add to Pickup
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-xl border border-[#065F46] bg-emerald-50 p-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#065F46] shadow-xs hover:bg-emerald-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold text-[#065F46]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#065F46] text-white hover:bg-[#044432]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Prescription Refill & Pharmacist Consultation Desk */}
      <section
        id="order-desk"
        className="clinical-grid-bg border-y border-slate-200/90 bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#065F46]">
                Online Pharmacy Desk
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
                Prepare your refill ahead of arrival or book a private consult.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Every online submission generates an instant{" "}
                <strong className="font-semibold text-[#0F172A]">
                  PMZ-2026-XXXX
                </strong>{" "}
                clinical reference code saved directly to our dispensing queue.
                You can track preparation status live and confirm prescription
                photos via WhatsApp.
              </p>

              {/* Active Basket Summary */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    {formMode === "refill"
                      ? "Selected Pickup Basket"
                      : "Selected Clinical Session"}
                  </h3>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-[#065F46]">
                    {formMode === "refill" ? "Refill / Order" : "Consultation"}
                  </span>
                </div>

                {formMode === "refill" ? (
                  basketLines.length > 0 ? (
                    <div className="mt-4 space-y-3">
                      {basketLines.map(({ item, quantity }) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 text-sm"
                        >
                          <span className="text-slate-700">
                            <strong className="text-[#0F172A]">
                              {quantity}×
                            </strong>{" "}
                            {item.name}
                          </span>
                          <span className="shrink-0 font-semibold text-[#0F172A]">
                            {formatXaf(item.priceXaf * quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-[#065F46]">
                        <span>Estimated Guide Total</span>
                        <span>{formatXaf(basketTotalXaf)}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-xs leading-relaxed text-slate-500">
                      No catalog items added yet. You can add items from the
                      catalog above, or simply type your doctor&apos;s
                      prescription medication names in the form.
                    </p>
                  )
                ) : (
                  <div className="mt-4 space-y-2 text-sm">
                    <p className="font-semibold text-[#0F172A]">
                      {selectedConsultation?.name}
                    </p>
                    <p className="text-xs text-slate-600">
                      {selectedConsultation?.subtitle}
                    </p>
                    <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-[#065F46]">
                      <span>Clinical Session Fee</span>
                      <span>
                        {selectedConsultation
                          ? formatXaf(selectedConsultation.priceXaf)
                          : "2,500 XAF"}
                      </span>
                    </div>
                  </div>
                )}

                <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                  Dispensing &amp; counseling supervised by{" "}
                  <strong className="text-slate-700">{LEAD_PHARMACIST}</strong>
                  . Final pricing for custom prescriptions is verified against
                  your written prescription at pickup.
                </p>
              </div>
            </div>

            {/* Right Interactive Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
                {/* Mode Toggle */}
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setFormMode("refill");
                      setErrorMsg(null);
                    }}
                    className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                      formMode === "refill"
                        ? "bg-[#065F46] text-white shadow-sm"
                        : "text-slate-600 hover:text-[#0F172A]"
                    }`}
                  >
                    <Pill className="h-4 w-4" />
                    Prescription Refill / Pickup
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFormMode("consultation");
                      setErrorMsg(null);
                    }}
                    className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                      formMode === "consultation"
                        ? "bg-[#065F46] text-white shadow-sm"
                        : "text-slate-600 hover:text-[#0F172A]"
                    }`}
                  >
                    <Stethoscope className="h-4 w-4" />
                    Pharmacist Consultation
                  </button>
                </div>

                {confirmation?.ok ? (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#065F46]" />
                      <div className="flex-1">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#065F46]">
                          Request Logged in Pharmacy Queue
                        </p>
                        <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0F172A]">
                          Reference: {confirmation.reference_code}
                        </h3>
                        <p className="mt-2 text-sm text-slate-700">
                          {confirmation.summary}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600">
                          <span className="rounded-md bg-white px-2.5 py-1 font-medium">
                            Slot: {confirmation.scheduled_date} ·{" "}
                            {confirmation.scheduled_time}
                          </span>
                          {typeof confirmation.total_xaf === "number" &&
                            confirmation.total_xaf > 0 && (
                              <span className="rounded-md bg-white px-2.5 py-1 font-semibold text-[#065F46]">
                                Guide Total: {formatXaf(confirmation.total_xaf)}
                              </span>
                            )}
                        </div>

                        <div className="mt-5 flex flex-wrap gap-3">
                          {confirmation.reference_code && (
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyCode(confirmation.reference_code!)
                              }
                              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-xs font-bold text-[#065F46] hover:bg-emerald-100"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-4 w-4" />
                                  Copied Code
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4" />
                                  Copy Reference Code
                                </>
                              )}
                            </button>
                          )}

                          {confirmation.whatsapp_url && (
                            <a
                              href={confirmation.whatsapp_url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#065F46] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#044432]"
                            >
                              <MessageCircle className="h-4 w-4 text-[#10B981]" />
                              Send Rx Photo on WhatsApp
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => setConfirmation(null)}
                            className="inline-flex items-center rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#0F172A]"
                          >
                            Submit Another Request
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    {formMode === "refill" ? (
                      <>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                            Fulfillment Preference
                          </label>
                          <div className="mt-2 grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setFulfillmentMode("counter_pickup")
                              }
                              className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                                fulfillmentMode === "counter_pickup"
                                  ? "border-[#065F46] bg-emerald-50 text-[#065F46]"
                                  : "border-slate-200 text-slate-600 hover:border-slate-300"
                              }`}
                            >
                              Express Counter Pickup
                              <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                                Opposite Eta Palace Hotel
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setFulfillmentMode("molyko_delivery")
                              }
                              className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                                fulfillmentMode === "molyko_delivery"
                                  ? "border-[#065F46] bg-emerald-50 text-[#065F46]"
                                  : "border-slate-200 text-slate-600 hover:border-slate-300"
                              }`}
                            >
                              Molyko Courier Dispatch
                              <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                                Buea neighborhood drop-off
                              </span>
                            </button>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="rx-details"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                          >
                            Prescription Medications / Refill List{" "}
                            {basketLines.length === 0 && (
                              <span className="text-rose-600">*</span>
                            )}
                          </label>
                          <textarea
                            id="rx-details"
                            rows={3}
                            value={prescriptionDetails}
                            onChange={(e) =>
                              setPrescriptionDetails(e.target.value)
                            }
                            placeholder="e.g. Amlodipine 5mg (1 box), Metformin 500mg (1 box), Pediatric Paracetamol syrup..."
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#065F46] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="consult-service"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                          >
                            Screening or Consultation
                          </label>
                          <select
                            id="consult-service"
                            value={serviceId}
                            onChange={(e) => setServiceId(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                          >
                            {CONSULTATION_SERVICES.map((svc) => (
                              <option key={svc.id} value={svc.id}>
                                {svc.name} ({formatXaf(svc.priceXaf)})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="age-group"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                          >
                            Patient Category
                          </label>
                          <select
                            id="age-group"
                            value={patientAgeGroup}
                            onChange={(e) =>
                              setPatientAgeGroup(
                                e.target.value as typeof patientAgeGroup
                              )
                            }
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                          >
                            <option value="Adult">Adult</option>
                            <option value="Pediatric / Child">
                              Pediatric / Child
                            </option>
                            <option value="Maternal / Prenatal">
                              Maternal / Prenatal
                            </option>
                            <option value="Senior (60+)">Senior (60+)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Patient Contact & Schedule */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="patient-name"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          Patient / Full Name{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="patient-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Ndi Beatrice"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="patient-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          Phone / WhatsApp{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="patient-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6XX XXX XXX"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="scheduled-date"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          Preferred Date{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <div className="relative mt-1.5">
                          <input
                            id="scheduled-date"
                            type="date"
                            required
                            value={scheduledDate}
                            onChange={(e) => setScheduledDate(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="scheduled-time"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          Time Window <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="scheduled-time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="patient-email"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="patient-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="clinical-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        Allergies, Insurance Card, or Pharmacist Notes
                      </label>
                      <input
                        id="clinical-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Penicillin allergy, CNPS / private insurance card, or Molyko landmark..."
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {errorMsg && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#065F46] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-950/15 transition hover:bg-[#044432] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting to Pharmacy Desk...
                        </>
                      ) : (
                        <>
                          <Calendar className="h-4 w-4 text-[#10B981]" />
                          {formMode === "refill"
                            ? "Submit Prescription Refill / Pickup Order"
                            : "Confirm Pharmacist Consultation Slot"}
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
    </>
  );
}
