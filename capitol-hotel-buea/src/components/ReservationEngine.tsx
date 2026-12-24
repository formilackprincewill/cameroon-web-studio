"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BedDouble,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BANQUET_OFFERINGS,
  calculateNights,
  findBanquetById,
  findRoomById,
  formatXaf,
  HOTEL_PROFILE,
  ROOM_OFFERINGS,
} from "@/lib/catalog";

interface BookingReceipt {
  booking_code: string;
  record_kind: "room" | "banquet";
  selection_title: string;
  customer_name: string;
  customer_phone: string;
  scheduled_date: string;
  scheduled_time: string;
  end_date: string | null;
  quantity_or_guests: number;
  total_xaf: number;
  status: string;
  whatsapp_url: string;
}

function addDaysIso(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function ReservationEngine() {
  const [mode, setMode] = useState<"room" | "banquet">("room");

  // Room fields
  const [roomId, setRoomId] = useState<string>(ROOM_OFFERINGS[0].id);
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [roomCount, setRoomCount] = useState<number>(1);
  const [roomGuests, setRoomGuests] = useState<number>(2);
  const [kitchenRequest, setKitchenRequest] = useState<string>("");

  // Banquet fields
  const [banquetId, setBanquetId] = useState<string>(BANQUET_OFFERINGS[1].id);
  const [eventDate, setEventDate] = useState<string>("");
  const [eventTime, setEventTime] = useState<string>("10:00");
  const [eventType, setEventType] = useState<string>("Corporate Seminar / NGO Workshop");
  const [banquetGuests, setBanquetGuests] = useState<number>(120);
  const [cateringPreference, setCateringPreference] = useState<string>(
    "Authentic Cameroonian Buffet (Ndolé, Eru, Fried Plantains) + Grilled Fish"
  );

  // Guest contact fields
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Populate default dates cleanly on client to avoid hydration mismatch
  useEffect(() => {
    setCheckIn((prev) => prev || addDaysIso(1));
    setCheckOut((prev) => prev || addDaysIso(3));
    setEventDate((prev) => prev || addDaysIso(14));
  }, []);

  // Listen for card selections from Rooms or Banquet showcases
  useEffect(() => {
    function onSelectOffering(evt: Event) {
      const custom = evt as CustomEvent<{
        recordKind: "room" | "banquet";
        offeringId: string;
      }>;
      if (!custom.detail) return;
      setReceipt(null);
      setErrorMessage(null);

      if (custom.detail.recordKind === "room") {
        setMode("room");
        const found = findRoomById(custom.detail.offeringId);
        if (found) {
          setRoomId(found.id);
          setRoomGuests((g) => Math.min(g, found.maxGuests * roomCount));
        }
      } else {
        setMode("banquet");
        const found = findBanquetById(custom.detail.offeringId);
        if (found) {
          setBanquetId(found.id);
          setBanquetGuests(Math.min(Math.max(found.minGuests, 60), found.maxGuests));
        }
      }
    }

    window.addEventListener("capitol:select-offering", onSelectOffering);
    return () => {
      window.removeEventListener("capitol:select-offering", onSelectOffering);
    };
  }, [roomCount]);

  const selectedRoom = useMemo(
    () => findRoomById(roomId) ?? ROOM_OFFERINGS[0],
    [roomId]
  );

  const selectedBanquet = useMemo(
    () => findBanquetById(banquetId) ?? BANQUET_OFFERINGS[0],
    [banquetId]
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    return Math.max(0, calculateNights(checkIn, checkOut));
  }, [checkIn, checkOut]);

  const estimatedTotalXaf = useMemo(() => {
    if (mode === "room") {
      return selectedRoom.pricePerNightXaf * Math.max(1, nights) * roomCount;
    }
    return selectedBanquet.priceXaf;
  }, [mode, selectedRoom, selectedBanquet, nights, roomCount]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const payload =
        mode === "room"
          ? {
              record_kind: "room" as const,
              offering_id: selectedRoom.id,
              scheduled_date: checkIn,
              end_date: checkOut,
              scheduled_time: arrivalTime,
              quantity_or_guests: roomGuests,
              room_count: roomCount,
              kitchen_request: kitchenRequest.trim() || undefined,
              customer_name: customerName.trim(),
              customer_phone: customerPhone.trim(),
              customer_email: customerEmail.trim() || undefined,
              notes: notes.trim() || undefined,
            }
          : {
              record_kind: "banquet" as const,
              offering_id: selectedBanquet.id,
              scheduled_date: eventDate,
              end_date: eventDate,
              scheduled_time: eventTime,
              quantity_or_guests: banquetGuests,
              event_type: eventType.trim(),
              catering_preference: cateringPreference.trim() || undefined,
              customer_name: customerName.trim(),
              customer_phone: customerPhone.trim(),
              customer_email: customerEmail.trim() || undefined,
              notes: notes.trim() || undefined,
            };

      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMessage(
          data.error || "Please review your reservation details and try again."
        );
        return;
      }

      setReceipt({
        booking_code: data.booking_code,
        record_kind: data.record.record_kind,
        selection_title: data.record.selection_title,
        customer_name: data.record.customer_name,
        customer_phone: data.record.customer_phone,
        scheduled_date: data.record.scheduled_date,
        scheduled_time: data.record.scheduled_time,
        end_date: data.record.end_date,
        quantity_or_guests: data.record.quantity_or_guests,
        total_xaf: data.record.total_xaf,
        status: data.record.status,
        whatsapp_url: data.whatsapp_url,
      });
    } catch {
      setErrorMessage(
        "Network error while submitting your reservation. Please try again or reach us via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  function handleJumpToTracker(code: string) {
    window.dispatchEvent(
      new CustomEvent("capitol:lookup-code", { detail: { code } })
    );
    const el = document.getElementById("track");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section
      id="reserve"
      className="scroll-mt-24 border-y border-mahogany/10 bg-linen/70 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
              Direct Clerks Quarters Reservations
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-mahogany sm:text-4xl">
              Reserve Your Stay or Banquet Hall
            </h2>
            <p className="mt-3 text-base leading-relaxed text-umber">
              Instant server-verified XAF pricing with a unique{" "}
              <span className="font-semibold text-mahogany">CAP-2026</span>{" "}
              booking reference and 1-click WhatsApp desk confirmation.
            </p>
          </div>

          {/* Dual-Mode Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Reservation Mode"
            className="inline-flex rounded-sm border border-mahogany/15 bg-alabaster p-1 shadow-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "room"}
              onClick={() => {
                setMode("room");
                setErrorMessage(null);
              }}
              className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                mode === "room"
                  ? "bg-mahogany text-ivory shadow-xs"
                  : "text-umber hover:text-mahogany"
              }`}
            >
              <BedDouble className="h-4 w-4 text-gold" />
              <span>Room Stay</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "banquet"}
              onClick={() => {
                setMode("banquet");
                setErrorMessage(null);
              }}
              className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                mode === "banquet"
                  ? "bg-mahogany text-ivory shadow-xs"
                  : "text-umber hover:text-mahogany"
              }`}
            >
              <Building2 className="h-4 w-4 text-gold" />
              <span>Banquet &amp; Event</span>
            </button>
          </div>
        </div>

        {/* Confirmed Receipt View */}
        {receipt ? (
          <div className="mx-auto max-w-3xl overflow-hidden rounded-sm border border-gold/40 bg-alabaster shadow-lg">
            <div className="bg-forest px-6 py-7 text-ivory sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold-light">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                      Reservation Logged · Capitol Hotel Residence
                    </p>
                    <h3 className="mt-0.5 font-serif text-2xl font-semibold">
                      Thank You, {receipt.customer_name}
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-gold/40 bg-mahogany/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-light">
                  Status: {receipt.status}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Booking Code Highlight */}
              <div className="flex flex-col items-start justify-between gap-4 rounded-sm border border-gold/30 bg-ivory px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-umber">
                    Your Official Booking Reference
                  </span>
                  <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-mahogany sm:text-3xl">
                    {receipt.booking_code}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode(receipt.booking_code)}
                  className="inline-flex items-center gap-2 rounded-sm border border-mahogany/20 bg-alabaster px-4 py-2 text-xs font-semibold uppercase tracking-wider text-mahogany transition hover:border-gold hover:bg-linen"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-forest" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {/* Summary Grid */}
              <dl className="mt-6 grid gap-4 border-b border-mahogany/10 pb-6 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-umber">
                    {receipt.record_kind === "room"
                      ? "Selected Room"
                      : "Banquet Package"}
                  </dt>
                  <dd className="mt-1 font-semibold text-mahogany">
                    {receipt.selection_title}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-umber">
                    {receipt.record_kind === "room"
                      ? "Check-In / Check-Out"
                      : "Event Date & Time"}
                  </dt>
                  <dd className="mt-1 font-semibold text-mahogany">
                    {receipt.record_kind === "room"
                      ? `${receipt.scheduled_date} → ${receipt.end_date}`
                      : `${receipt.scheduled_date} at ${receipt.scheduled_time}`}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-umber">
                    Guests
                  </dt>
                  <dd className="mt-1 font-semibold text-mahogany">
                    {receipt.quantity_or_guests}{" "}
                    {receipt.quantity_or_guests === 1 ? "Guest" : "Guests"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-umber">
                    Verified Total Estimate
                  </dt>
                  <dd className="mt-1 font-serif text-xl font-semibold text-forest">
                    {formatXaf(receipt.total_xaf)}
                  </dd>
                </div>
              </dl>

              {/* Next Actions */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={receipt.whatsapp_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory shadow-sm transition hover:bg-mahogany"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light" />
                  <span>Confirm Instantly on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleJumpToTracker(receipt.booking_code)}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-mahogany/20 bg-ivory px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-mahogany transition hover:border-gold hover:bg-linen"
                >
                  <Search className="h-4 w-4 text-gold-dark" />
                  <span>Track Live Status</span>
                </button>
              </div>

              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="text-xs font-semibold uppercase tracking-wider text-umber underline underline-offset-4 transition hover:text-mahogany"
                >
                  Create Another Reservation
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Interactive Booking Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-sm border border-mahogany/12 bg-alabaster p-6 shadow-sm sm:p-8 lg:col-span-8"
            >
              {mode === "room" ? (
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="room-select"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-umber"
                    >
                      1. Choose Your Room or Suite
                    </label>
                    <select
                      id="room-select"
                      value={roomId}
                      onChange={(e) => {
                        setRoomId(e.target.value);
                        const found = findRoomById(e.target.value);
                        if (found) {
                          setRoomGuests((g) =>
                            Math.min(g, found.maxGuests * roomCount)
                          );
                        }
                      }}
                      className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-4 py-3 text-sm font-medium text-mahogany focus:border-gold focus:outline-none"
                    >
                      {ROOM_OFFERINGS.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.title} — {formatXaf(room.pricePerNightXaf)} / night (Up to{" "}
                          {room.maxGuests} guests)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="check-in"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Check-In Date
                      </label>
                      <div className="relative mt-2">
                        <input
                          id="check-in"
                          type="date"
                          required
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="check-out"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Check-Out Date
                      </label>
                      <div className="relative mt-2">
                        <input
                          id="check-out"
                          type="date"
                          required
                          value={checkOut}
                          min={checkIn || undefined}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="arrival-time"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Est. Arrival Time
                      </label>
                      <input
                        id="arrival-time"
                        type="time"
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="room-count"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Number of Rooms
                      </label>
                      <select
                        id="room-count"
                        value={roomCount}
                        onChange={(e) => {
                          const count = Number(e.target.value);
                          setRoomCount(count);
                          setRoomGuests((g) =>
                            Math.min(g, selectedRoom.maxGuests * count)
                          );
                        }}
                        className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Room" : "Rooms"}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="room-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Total Guests (Max {selectedRoom.maxGuests * roomCount})
                      </label>
                      <input
                        id="room-guests"
                        type="number"
                        min={1}
                        max={selectedRoom.maxGuests * roomCount}
                        value={roomGuests}
                        onChange={(e) => setRoomGuests(Number(e.target.value))}
                        className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="kitchen-request"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                    >
                      Optional Pre-Order from Our Cameroonian Kitchen
                    </label>
                    <input
                      id="kitchen-request"
                      type="text"
                      value={kitchenRequest}
                      onChange={(e) => setKitchenRequest(e.target.value)}
                      placeholder="e.g., Fresh Achu & Yellow Soup on arrival, or Evening Grilled Fish BBQ"
                      className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany placeholder:text-umber/55 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="banquet-select"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-umber"
                    >
                      1. Choose Banquet or Conference Package
                    </label>
                    <select
                      id="banquet-select"
                      value={banquetId}
                      onChange={(e) => {
                        setBanquetId(e.target.value);
                        const found = findBanquetById(e.target.value);
                        if (found && banquetGuests > found.maxGuests) {
                          setBanquetGuests(found.maxGuests);
                        }
                      }}
                      className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-4 py-3 text-sm font-medium text-mahogany focus:border-gold focus:outline-none"
                    >
                      {BANQUET_OFFERINGS.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.title} — {formatXaf(pkg.priceXaf)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="event-date"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Event Date
                      </label>
                      <input
                        id="event-date"
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="event-time"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Start Time
                      </label>
                      <input
                        id="event-time"
                        type="time"
                        required
                        value={eventTime}
                        onChange={(e) => setEventTime(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="banquet-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Expected Guests (Max {selectedBanquet.maxGuests})
                      </label>
                      <input
                        id="banquet-guests"
                        type="number"
                        min={10}
                        max={selectedBanquet.maxGuests}
                        required
                        value={banquetGuests}
                        onChange={(e) =>
                          setBanquetGuests(Number(e.target.value))
                        }
                        className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="event-type"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Event Category
                      </label>
                      <select
                        id="event-type"
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                      >
                        <option value="Corporate Seminar / NGO Workshop">
                          Corporate Seminar / NGO Workshop
                        </option>
                        <option value="Wedding Reception & Traditional Feast">
                          Wedding Reception &amp; Traditional Feast
                        </option>
                        <option value="Birthday / Private Celebration">
                          Birthday / Private Celebration
                        </option>
                        <option value="University / Academic Symposium">
                          University / Academic Symposium
                        </option>
                        <option value="Executive Board Retreat">
                          Executive Board Retreat
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="catering-pref"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-umber"
                      >
                        Catering &amp; Kitchen Preference
                      </label>
                      <input
                        id="catering-pref"
                        type="text"
                        value={cateringPreference}
                        onChange={(e) => setCateringPreference(e.target.value)}
                        placeholder="e.g., Traditional Buffet (Achu, Ekwang, Ndolé) + BBQ"
                        className="mt-2 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Guest / Organizer Contact Details */}
              <div className="mt-8 border-t border-mahogany/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-umber">
                  2. Guest / Organizer Contact Information
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
                    >
                      Full Name *
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g., Dr. Emmanuel Ndi"
                      className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany placeholder:text-umber/55 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
                    >
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany placeholder:text-umber/55 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@organization.org"
                      className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany placeholder:text-umber/55 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-umber"
                    >
                      Special Requests (Optional)
                    </label>
                    <input
                      id="guest-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Late check-in, airport shuttle inquiry, extra seating..."
                      className="mt-1.5 w-full rounded-sm border border-mahogany/20 bg-ivory px-3.5 py-2.5 text-sm text-mahogany placeholder:text-umber/55 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-5 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {errorMessage}
                </div>
              )}

              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-mahogany/10 pt-6 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-umber">
                  No card charged online. Settle at our Clerks Quarters reception
                  or via MTN MoMo / Orange Money upon confirmation.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-sm bg-mahogany px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition hover:bg-forest disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-gold" />
                      <span>Securing Reservation...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-gold" />
                      <span>
                        {mode === "room"
                          ? "Confirm Room Request"
                          : "Confirm Banquet Request"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Right: Live Summary & Assurance Panel */}
            <aside className="flex flex-col justify-between rounded-sm border border-mahogany/15 bg-mahogany p-6 text-ivory shadow-md sm:p-8 lg:col-span-4">
              <div>
                <div className="flex items-center justify-between border-b border-ivory/15 pb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    Live Rate Summary
                  </span>
                  <span className="rounded-full bg-forest px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-sage">
                    Official XAF
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold text-ivory">
                  {mode === "room"
                    ? selectedRoom.title
                    : selectedBanquet.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ivory/75">
                  {mode === "room"
                    ? selectedRoom.subtitle
                    : selectedBanquet.subtitle}
                </p>

                <ul className="mt-6 space-y-3 border-y border-ivory/12 py-5 text-sm">
                  {mode === "room" ? (
                    <>
                      <li className="flex items-center justify-between text-ivory/85">
                        <span className="inline-flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gold" />
                          Duration
                        </span>
                        <span className="font-semibold text-ivory">
                          {nights > 0
                            ? `${nights} ${nights === 1 ? "Night" : "Nights"}`
                            : "Select dates"}
                        </span>
                      </li>
                      <li className="flex items-center justify-between text-ivory/85">
                        <span className="inline-flex items-center gap-2">
                          <BedDouble className="h-4 w-4 text-gold" />
                          Rooms × Rate
                        </span>
                        <span className="font-semibold text-ivory">
                          {roomCount} × {formatXaf(selectedRoom.pricePerNightXaf)}
                        </span>
                      </li>
                      <li className="flex items-center justify-between text-ivory/85">
                        <span className="inline-flex items-center gap-2">
                          <Users className="h-4 w-4 text-gold" />
                          Guests
                        </span>
                        <span className="font-semibold text-ivory">
                          {roomGuests}
                        </span>
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-center justify-between text-ivory/85">
                        <span className="inline-flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gold" />
                          Event Date
                        </span>
                        <span className="font-semibold text-ivory">
                          {eventDate || "Select date"}
                        </span>
                      </li>
                      <li className="flex items-center justify-between text-ivory/85">
                        <span className="inline-flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gold" />
                          Start Time
                        </span>
                        <span className="font-semibold text-ivory">
                          {eventTime}
                        </span>
                      </li>
                      <li className="flex items-center justify-between text-ivory/85">
                        <span className="inline-flex items-center gap-2">
                          <Users className="h-4 w-4 text-gold" />
                          Expected Guests
                        </span>
                        <span className="font-semibold text-ivory">
                          {banquetGuests} ({selectedBanquet.capacityLabel})
                        </span>
                      </li>
                    </>
                  )}
                </ul>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory/70">
                    Estimated Total
                  </span>
                  <span className="font-serif text-3xl font-semibold text-gold-light">
                    {formatXaf(estimatedTotalXaf)}
                  </span>
                </div>
              </div>

              <div className="mt-8 space-y-3 rounded-sm border border-gold/25 bg-espresso/90 p-4 text-xs leading-relaxed text-ivory/80">
                <p className="flex items-center gap-2 font-semibold uppercase tracking-wider text-gold-light">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Capitol Residence Guarantee</span>
                </p>
                <p>
                  Every reservation includes 24/7 standby generator power, clean
                  pressurized hot/cold water, Wi-Fi, fitness center access, and
                  guarded Clerks Quarters parking.
                </p>
                <p className="text-ivory/65">
                  Direct Desk: {HOTEL_PROFILE.landlineDisplay} · WhatsApp{" "}
                  {HOTEL_PROFILE.whatsappDisplay}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
