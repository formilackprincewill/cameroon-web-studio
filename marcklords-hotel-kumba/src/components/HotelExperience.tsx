"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MapPin,
  MessageCircle,
  Music,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  EVENT_OFFERINGS,
  HOTEL_INFO,
  OFFERING_BY_ID,
  ROOM_OFFERINGS,
  type RecordKind,
  computeNights,
  formatXaf,
} from "@/lib/hotel-data";

interface ReservationConfirmation {
  referenceCode: string;
  recordKind: RecordKind;
  itemName: string;
  unitLabel: string;
  quantity: number;
  guests: number;
  checkInDate: string;
  checkOutDate: string | null;
  unitPriceXaf: number;
  totalXaf: number;
  customerName: string;
  customerPhone: string;
  status: string;
  whatsappUrl: string;
}

interface LookupResult {
  reference_code?: string;
  record_kind?: string;
  customer_name?: string;
  item_name?: string;
  quantity?: number;
  guests?: number;
  check_in_date?: string;
  check_out_date?: string | null;
  total_xaf?: number;
  status?: string;
  notes?: string | null;
  created_at?: string;
}

function getDefaultDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function statusPillClasses(status?: string): string {
  switch ((status ?? "").toLowerCase()) {
    case "confirmed":
      return "bg-emerald-900/15 text-emerald-900 border-emerald-700/30";
    case "checked_in":
      return "bg-gold/20 text-espresso border-gold/50";
    case "completed":
      return "bg-espresso text-alabaster border-espresso";
    case "cancelled":
      return "bg-burgundy/15 text-burgundy border-burgundy/30";
    default:
      return "bg-amber-900/10 text-amber-900 border-amber-700/30";
  }
}

export default function HotelExperience() {
  // Reservation Engine state
  const [mode, setMode] = useState<RecordKind>("room");
  const [selectedItemId, setSelectedItemId] = useState<string>(ROOM_OFFERINGS[1].id);
  const [checkInDate, setCheckInDate] = useState<string>(() => getDefaultDate(1));
  const [checkOutDate, setCheckOutDate] = useState<string>(() => getDefaultDate(3));
  const [eventDate, setEventDate] = useState<string>(() => getDefaultDate(5));
  const [eventQty, setEventQty] = useState<number>(1);
  const [guests, setGuests] = useState<number>(2);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ReservationConfirmation | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Tracker state
  const [lookupRef, setLookupRef] = useState<string>("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);

  // Inquiry state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqSubject, setInqSubject] = useState("Room Availability & Shuttle Inquiry");
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const activeOfferings = mode === "room" ? ROOM_OFFERINGS : EVENT_OFFERINGS;
  const selectedOffering = useMemo(() => {
    const found = OFFERING_BY_ID[selectedItemId];
    if (found && found.kind === mode) return found;
    return activeOfferings[0];
  }, [selectedItemId, mode, activeOfferings]);

  const estimatedQty =
    mode === "room" ? computeNights(checkInDate, checkOutDate) : Math.max(1, eventQty);
  const estimatedTotal = selectedOffering.priceXaf * estimatedQty;

  function selectAndScrollToReserve(nextMode: RecordKind, itemId: string) {
    setMode(nextMode);
    setSelectedItemId(itemId);
    setConfirmation(null);
    setBookingError(null);
    if (nextMode === "event") {
      setGuests(itemId === "cabaret-vip-table" ? 6 : 40);
      setEventQty(1);
    } else {
      setGuests(2);
    }
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleModeSwitch(nextMode: RecordKind) {
    setMode(nextMode);
    setConfirmation(null);
    setBookingError(null);
    if (nextMode === "room") {
      setSelectedItemId(ROOM_OFFERINGS[1].id);
      setGuests(2);
    } else {
      setSelectedItemId(EVENT_OFFERINGS[0].id);
      setGuests(40);
      setEventQty(1);
    }
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingError(null);
    setSubmittingBooking(true);

    const payload =
      mode === "room"
        ? {
            recordKind: "room" as const,
            itemId: selectedOffering.id,
            checkInDate,
            checkOutDate,
            guests,
            customerName,
            customerPhone,
            customerEmail,
            notes,
          }
        : {
            recordKind: "event" as const,
            itemId: selectedOffering.id,
            eventDate,
            quantity: eventQty,
            guests,
            customerName,
            customerPhone,
            customerEmail,
            notes,
          };

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setBookingError(json.error ?? "Unable to complete your reservation. Please try again.");
      } else {
        setConfirmation(json.record as ReservationConfirmation);
        setLookupRef(json.record.referenceCode);
      }
    } catch {
      setBookingError("Network error while submitting reservation. Please try again.");
    } finally {
      setSubmittingBooking(false);
    }
  }

  async function runLookup(refValue: string) {
    const trimmed = refValue.trim().toUpperCase();
    if (!trimmed) {
      setLookupError("Please enter a reservation reference code.");
      return;
    }
    setLookupRef(trimmed);
    setLookupError(null);
    setLookupResult(null);
    setLookupLoading(true);

    try {
      const res = await fetch(`/api/records/lookup?ref=${encodeURIComponent(trimmed)}`);
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setLookupError(json.error ?? "Reservation not found.");
      } else {
        setLookupResult(json.booking as LookupResult);
      }
    } catch {
      setLookupError("Unable to reach the reservation tracker right now.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(null);
    setInqLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: inqName,
          phone: inqPhone,
          email: inqEmail,
          subject: inqSubject,
          message: inqMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInqError(json.error ?? "Could not send message. Please try again.");
      } else {
        setInqSuccess(json.message ?? "Your inquiry has been received by our front desk.");
        setInqName("");
        setInqPhone("");
        setInqEmail("");
        setInqMessage("");
      }
    } catch {
      setInqError("Network error while sending inquiry.");
    } finally {
      setInqLoading(false);
    }
  }

  function copyReference(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  }

  return (
    <>
      {/* ROOMS & SUITES SHOWCASE */}
      <section id="rooms" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Accommodations · Multi-Story Elevator Access
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-espresso sm:text-5xl">
              Central Kumba Rooms &amp; Executive Suites
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-espresso/75">
              Every floor of Marcklords Hotel is served by our central elevator, pairing effortless
              accessibility with cool air-conditioning, crisp bedding, flat-screen TVs, and fast
              Wi-Fi steps from Sonac Street.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <div className="inline-flex items-center gap-3 rounded-full border border-espresso/15 bg-white px-5 py-2.5 text-sm text-espresso shadow-xs">
              <Clock className="h-4 w-4 text-gold" />
              <span>
                Check-in <strong>{HOTEL_INFO.checkInTime}</strong> · Check-out{" "}
                <strong>{HOTEL_INFO.checkOutTime}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Featured Suite Editorial Banner */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-espresso/10 bg-espresso text-alabaster shadow-xl">
          <div className="grid lg:grid-cols-12">
            <div className="relative min-h-[300px] lg:col-span-6 lg:min-h-[380px]">
              <img
                src="/images/central-suite.jpg"
                alt="Marcklords Hotel Executive Central Suite in Kumba"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-espresso/40" />
              <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-espresso/85 px-4 py-1.5 text-xs font-medium tracking-wide text-gold backdrop-blur-sm border border-gold/30">
                <Building2 className="h-3.5 w-3.5" />
                Direct Elevator Access · Upper Executive Floors
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Signature Central Stay
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                Quiet Executive Comfort Above Sonac Street
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-alabaster/80 sm:text-base">
                Whether you are visiting Kumba for business, government delegations, or a weekend
                celebration, our upper-story suites deliver serene rest with on-site restaurant room
                service, guarded parking, and immediate access to Kumba Main Market and CPDM Hall.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => selectAndScrollToReserve("room", "executive-central-suite")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-espresso transition hover:bg-gold-light"
                >
                  Reserve Executive Suite
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectAndScrollToReserve("room", "marcklords-royal-suite")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-alabaster/25 px-6 py-3 text-sm font-medium text-alabaster transition hover:border-gold hover:text-gold"
                >
                  Explore Royal Suite · 55,000 XAF
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Room Tier Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ROOM_OFFERINGS.map((room) => (
            <article
              key={room.id}
              className="group flex flex-col justify-between rounded-2xl border border-espresso/10 bg-white p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-espresso/60">
                    <BedDouble className="h-3.5 w-3.5 text-gold" />
                    Up to {room.maxGuests} Guests
                  </span>
                  {room.badge && (
                    <span className="rounded-full bg-burgundy/10 px-2.5 py-0.5 text-[11px] font-semibold text-burgundy">
                      {room.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-espresso">
                  {room.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-1.5 border-b border-espresso/10 pb-4">
                  <span className="text-2xl font-bold tracking-tight text-espresso">
                    {formatXaf(room.priceXaf)}
                  </span>
                  <span className="text-xs font-medium text-espresso/60">/ {room.unitLabel}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-espresso/75">{room.summary}</p>

                <ul className="mt-4 space-y-2">
                  {room.highlights.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs text-espresso/80">
                      <Check className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => selectAndScrollToReserve("room", room.id)}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-espresso px-4 py-3 text-sm font-semibold text-alabaster transition hover:bg-burgundy"
              >
                Reserve This Room
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* CABARET LIVE-BAND & CONFERENCE HALL SECTION */}
      <section
        id="cabaret"
        className="relative overflow-hidden bg-espresso py-24 text-alabaster"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(92, 31, 42, 0.9), transparent 52%), radial-gradient(circle at 85% 80%, rgba(194, 145, 62, 0.3), transparent 48%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Business by Day · Live-Band Cabaret by Night
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-5xl">
              Executive Conference Hall &amp; Velvet Cabaret Lounge
            </h2>
            <p className="mt-4 text-base leading-relaxed text-alabaster/80">
              Host decisive corporate meetings in our central Kumba conference hall, then unwind at
              Marcklords&apos; signature Live-Band Cabaret Lounge with chilled hospitality, grilled
              cuisine, and reserved VIP stage-view seating.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {EVENT_OFFERINGS.map((pkg, idx) => {
              const isCabaret = pkg.id === "cabaret-vip-table";
              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-3xl border p-8 sm:p-10 transition ${
                    isCabaret
                      ? "border-gold/35 bg-gradient-to-br from-burgundy to-burgundy-deep shadow-2xl"
                      : "border-alabaster/15 bg-white/[0.04] backdrop-blur-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                        {isCabaret ? (
                          <Music className="h-3.5 w-3.5" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5" />
                        )}
                        {pkg.badge ?? (idx === 0 ? "Executive Venue" : "VIP Nightlife")}
                      </span>
                      <span className="text-xs text-alabaster/70">
                        Up to {pkg.maxGuests} Guests
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold sm:text-3xl">
                      {pkg.name}
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2 border-b border-alabaster/15 pb-5">
                      <span className="text-3xl font-bold text-gold">
                        {formatXaf(pkg.priceXaf)}
                      </span>
                      <span className="text-sm text-alabaster/75">/ {pkg.unitLabel}</span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-alabaster/85 sm:text-base">
                      {pkg.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {pkg.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 rounded-xl bg-espresso/40 px-3.5 py-2.5 text-xs font-medium text-alabaster/90"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectAndScrollToReserve("event", pkg.id)}
                    className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-espresso transition hover:bg-gold-light"
                  >
                    {isCabaret ? "Reserve Cabaret VIP Table" : "Book Conference Hall Package"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DUAL-MODE RESERVATION ENGINE */}
      <section id="reserve" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Instant Direct Reservation · Server-Verified XAF Rates
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-espresso sm:text-4xl">
              Reserve Your Room, Conference Hall, or Cabaret VIP Table
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-espresso/75">
              Book directly with Marcklords Hotel reception. Receive your instant{" "}
              <strong className="font-semibold text-espresso">MLH-2026-XXXX</strong> reference code
              and confirm in one tap via WhatsApp.
            </p>

            {/* Mode Switcher */}
            <div className="mt-7 inline-flex rounded-2xl border border-espresso/15 bg-stone-warm/70 p-1.5">
              <button
                type="button"
                onClick={() => handleModeSwitch("room")}
                className={`flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                  mode === "room"
                    ? "bg-espresso text-alabaster shadow-sm"
                    : "text-espresso/75 hover:text-espresso"
                }`}
              >
                <BedDouble className="h-4 w-4 text-gold" />
                Room Stay
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch("event")}
                className={`flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                  mode === "event"
                    ? "bg-burgundy text-alabaster shadow-sm"
                    : "text-espresso/75 hover:text-espresso"
                }`}
              >
                <Music className="h-4 w-4 text-gold" />
                Conference &amp; Cabaret
              </button>
            </div>

            {confirmation ? (
              <div className="mt-8 rounded-3xl border border-gold/40 bg-white p-8 shadow-xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-semibold text-emerald-900">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Reservation Logged at Reception
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-espresso">
                      Thank you, {confirmation.customerName}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyReference(confirmation.referenceCode)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-espresso/15 bg-alabaster px-3.5 py-2 text-xs font-semibold text-espresso transition hover:border-gold"
                  >
                    {copiedRef ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                    {confirmation.referenceCode}
                  </button>
                </div>

                <dl className="mt-6 grid gap-4 rounded-2xl bg-alabaster p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-espresso/60">Selection</dt>
                    <dd className="mt-1 font-semibold text-espresso">{confirmation.itemName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-espresso/60">Total (XAF)</dt>
                    <dd className="mt-1 font-bold text-burgundy">
                      {formatXaf(confirmation.totalXaf)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-espresso/60">Schedule</dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {confirmation.recordKind === "room"
                        ? `${confirmation.checkInDate} → ${confirmation.checkOutDate} (${confirmation.quantity} night${confirmation.quantity > 1 ? "s" : ""})`
                        : `${confirmation.checkInDate} (${confirmation.quantity} ${confirmation.unitLabel})`}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-espresso/60">Guests &amp; Status</dt>
                    <dd className="mt-1 font-medium text-espresso">
                      {confirmation.guests} guest{confirmation.guests > 1 ? "s" : ""} ·{" "}
                      <span className="uppercase text-gold font-semibold">{confirmation.status}</span>
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirm on WhatsApp ({HOTEL_INFO.phoneDisplay})
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-espresso/20 px-5 py-3.5 text-sm font-semibold text-espresso transition hover:bg-stone-warm"
                  >
                    Make Another Booking
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleBookingSubmit}
                className="mt-7 space-y-5 rounded-3xl border border-espresso/10 bg-white p-6 shadow-sm sm:p-8"
              >
                <div>
                  <label
                    htmlFor="offering-select"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                  >
                    {mode === "room" ? "Select Room or Suite" : "Select Conference or Cabaret Package"}
                  </label>
                  <select
                    id="offering-select"
                    value={selectedOffering.id}
                    onChange={(e) => setSelectedItemId(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-3 text-sm font-medium text-espresso outline-none focus:border-gold"
                  >
                    {activeOfferings.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {formatXaf(item.priceXaf)} / {item.unitLabel}
                      </option>
                    ))}
                  </select>
                </div>

                {mode === "room" ? (
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="check-in"
                        className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                      >
                        Check-In Date
                      </label>
                      <input
                        id="check-in"
                        type="date"
                        required
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check-out"
                        className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                      >
                        Check-Out Date
                      </label>
                      <input
                        id="check-out"
                        type="date"
                        required
                        value={checkOutDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="room-guests"
                        className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                      >
                        Guests
                      </label>
                      <input
                        id="room-guests"
                        type="number"
                        min={1}
                        max={6}
                        required
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="event-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                      >
                        Event / Lounge Date
                      </label>
                      <input
                        id="event-date"
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="event-qty"
                        className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                      >
                        {selectedOffering.id === "cabaret-vip-table" ? "VIP Tables" : "Event Days"}
                      </label>
                      <input
                        id="event-qty"
                        type="number"
                        min={1}
                        max={14}
                        required
                        value={eventQty}
                        onChange={(e) => setEventQty(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="event-guests"
                        className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                      >
                        Expected Guests
                      </label>
                      <input
                        id="event-guests"
                        type="number"
                        min={1}
                        max={250}
                        required
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                      />
                    </div>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                    >
                      Full Name *
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      placeholder="e.g. Dr. Atemkeng Paul"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XXX XXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      placeholder="guest@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                    >
                      Special Requests (Shuttle, Floor, Catering)
                    </label>
                    <input
                      id="guest-notes"
                      type="text"
                      placeholder="Airport shuttle, late arrival, projector..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                    />
                  </div>
                </div>

                {bookingError && (
                  <div className="rounded-xl border border-burgundy/30 bg-burgundy/10 px-4 py-3 text-sm text-burgundy">
                    {bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submittingBooking}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-espresso px-6 py-4 text-sm font-semibold text-alabaster transition hover:bg-burgundy disabled:opacity-60"
                >
                  {submittingBooking ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Confirming with Reception...
                    </>
                  ) : (
                    <>
                      Confirm Reservation · {formatXaf(estimatedTotal)}
                      <ArrowRight className="h-4 w-4 text-gold" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: Live Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-espresso/10 bg-espresso p-8 text-alabaster shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Live Rate Breakdown
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold">
                {selectedOffering.name}
              </h3>
              <p className="mt-2 text-sm text-alabaster/75">{selectedOffering.summary}</p>

              <div className="mt-6 space-y-3 border-y border-alabaster/15 py-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-alabaster/70">Reservation Type</span>
                  <span className="font-semibold capitalize text-alabaster">
                    {mode === "room" ? "Room Stay" : "Conference / Cabaret"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-alabaster/70">Standard Rate</span>
                  <span className="font-semibold text-alabaster">
                    {formatXaf(selectedOffering.priceXaf)} / {selectedOffering.unitLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-alabaster/70">
                    {mode === "room" ? "Duration" : "Quantity"}
                  </span>
                  <span className="font-semibold text-alabaster">
                    {estimatedQty}{" "}
                    {mode === "room"
                      ? `night${estimatedQty > 1 ? "s" : ""}`
                      : `${selectedOffering.unitLabel}${estimatedQty > 1 ? "s" : ""}`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-alabaster/70">Guests</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-alabaster">
                    <Users className="h-3.5 w-3.5 text-gold" />
                    {guests}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-alabaster/70">
                  Server-Verified Total
                </span>
                <span className="font-display text-3xl font-bold text-gold">
                  {formatXaf(estimatedTotal)}
                </span>
              </div>

              <div className="mt-6 space-y-2.5 rounded-2xl bg-white/[0.06] p-4 text-xs text-alabaster/80">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
                  <span>Pay at Reception (Cash XAF / Mobile Money) upon arrival</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gold shrink-0" />
                  <span>Instant MLH-2026-XXXX code + 1-click WhatsApp confirmation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE BOOKING TRACKER */}
      <section
        id="track"
        className="border-y border-espresso/10 bg-stone-warm/60 py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Live Reception Lookup
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-espresso sm:text-4xl">
              Track Your Marcklords Reservation
            </h2>
            <p className="mt-2 text-sm text-espresso/75">
              Enter your booking reference code to check live confirmation status directly from our
              front desk database.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runLookup(lookupRef);
            }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/45" />
              <input
                type="text"
                value={lookupRef}
                onChange={(e) => setLookupRef(e.target.value)}
                placeholder="Enter reference code (e.g. MLH-2026-2301)"
                className="w-full rounded-xl border border-espresso/20 bg-white py-3.5 pl-11 pr-4 text-sm font-medium uppercase tracking-wider text-espresso outline-none focus:border-gold"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-espresso px-7 py-3.5 text-sm font-semibold text-alabaster transition hover:bg-burgundy disabled:opacity-60"
            >
              {lookupLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Check Status"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-espresso/70">
            <span>Try live demo reference:</span>
            <button
              type="button"
              onClick={() => runLookup(HOTEL_INFO.demoRef)}
              className="cursor-pointer rounded-full border border-gold/50 bg-white px-3.5 py-1 font-semibold text-espresso transition hover:bg-gold hover:text-espresso"
            >
              {HOTEL_INFO.demoRef}
            </button>
          </div>

          {lookupError && (
            <div className="mt-6 rounded-2xl border border-burgundy/30 bg-white p-5 text-center text-sm text-burgundy shadow-xs">
              {lookupError}
            </div>
          )}

          {lookupResult && (
            <div className="mt-6 rounded-2xl border border-espresso/10 bg-white p-6 shadow-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-espresso/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-espresso/55">
                    Reference Code
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-semibold text-espresso">
                    {lookupResult.reference_code ?? lookupRef}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${statusPillClasses(
                    lookupResult.status
                  )}`}
                >
                  {lookupResult.status ?? "pending"}
                </span>
              </div>

              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-espresso/55">Guest</dt>
                  <dd className="mt-1 font-semibold text-espresso">
                    {lookupResult.customer_name ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-espresso/55">
                    Room / Package
                  </dt>
                  <dd className="mt-1 font-semibold text-espresso">
                    {lookupResult.item_name ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-espresso/55">Total XAF</dt>
                  <dd className="mt-1 font-bold text-burgundy">
                    {typeof lookupResult.total_xaf === "number"
                      ? formatXaf(lookupResult.total_xaf)
                      : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-espresso/55">
                    Check-In / Date
                  </dt>
                  <dd className="mt-1 font-medium text-espresso">
                    {lookupResult.check_in_date ?? "—"}
                    {lookupResult.check_out_date ? ` → ${lookupResult.check_out_date}` : ""}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-espresso/55">Guests</dt>
                  <dd className="mt-1 font-medium text-espresso">{lookupResult.guests ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-espresso/55">Type</dt>
                  <dd className="mt-1 font-medium capitalize text-espresso">
                    {lookupResult.record_kind ?? "room"}
                  </dd>
                </div>
              </dl>
              {lookupResult.notes && (
                <p className="mt-4 rounded-xl bg-alabaster px-4 py-3 text-xs text-espresso/80">
                  <strong>Notes:</strong> {lookupResult.notes}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* LOCATION & FRONT DESK INQUIRY */}
      <section id="location" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Central Kumba Landmark
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-espresso sm:text-4xl">
              Find Us on Sonac Street
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-espresso/75 sm:text-base">
              Situated in the commercial heart of Kumba, directly opposite Ngassa Supermarket and
              minutes from Kumba Main Market and CPDM Hall.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-espresso/10 bg-white p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-espresso">Street Address</h3>
                  <p className="mt-1 text-sm text-espresso/75">{HOTEL_INFO.address}</p>
                  <p className="text-xs text-espresso/60">{HOTEL_INFO.landmarks}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-espresso/10 bg-white p-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-espresso">
                    24/7 Reception &amp; WhatsApp Desk
                  </h3>
                  <a
                    href={HOTEL_INFO.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-base font-bold text-burgundy hover:underline"
                  >
                    {HOTEL_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-espresso/60">
                    Direct booking assistance, corporate conference quotes &amp; shuttle dispatch.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-espresso/10 bg-white p-6 shadow-sm sm:p-10">
              <h3 className="font-display text-2xl font-semibold text-espresso">
                Message the Front Desk
              </h3>
              <p className="mt-1.5 text-sm text-espresso/70">
                Ask about group corporate rates, conference catering menus, shuttle pickups, or
                weekend Cabaret live-band schedules.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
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
                      className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={inqEmail}
                      onChange={(e) => setInqEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                    >
                      Subject *
                    </label>
                    <input
                      id="inq-subject"
                      type="text"
                      required
                      value={inqSubject}
                      onChange={(e) => setInqSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-2.5 text-sm text-espresso outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso/75"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={inqMessage}
                    onChange={(e) => setInqMessage(e.target.value)}
                    placeholder="Tell us your arrival date, group size, conference setup, or shuttle needs..."
                    className="mt-1.5 w-full rounded-xl border border-espresso/20 bg-alabaster px-4 py-3 text-sm text-espresso outline-none focus:border-gold"
                  />
                </div>

                {inqError && (
                  <div className="rounded-xl border border-burgundy/30 bg-burgundy/10 px-4 py-3 text-sm text-burgundy">
                    {inqError}
                  </div>
                )}

                {inqSuccess && (
                  <div className="rounded-xl border border-emerald-700/30 bg-emerald-900/10 px-4 py-3 text-sm text-emerald-900">
                    {inqSuccess}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={inqLoading}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-burgundy px-6 py-3.5 text-sm font-semibold text-alabaster transition hover:bg-espresso disabled:opacity-60"
                >
                  {inqLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4 text-gold" />
                  )}
                  Send Inquiry to Reception
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
