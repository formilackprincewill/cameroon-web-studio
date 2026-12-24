"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  GraduationCap,
  HeartHandshake,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  CATALOG_SERVICES,
  DEMO_TRACKING_REF,
  WHATSAPP_BASE_URL,
  WHATSAPP_NUMBER_DISPLAY,
  formatXaf,
  type Locale,
  type RecordKind,
} from "@/lib/catalog";
import { DICTIONARIES } from "@/lib/i18n";

interface BookingReceipt {
  refCode: string;
  recordKind: RecordKind;
  itemTitle: string;
  itemTitleEn?: string;
  quantity: number;
  amountXaf: number;
  status: string;
  whatsappUrl: string;
}

interface LookupRecord {
  ref_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  item_title?: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  amount_xaf?: number;
  quantity?: number;
  created_at?: string;
}

const TIME_SLOTS = [
  "09:00",
  "10:30",
  "12:00",
  "14:00",
  "15:30",
  "17:00",
  "18:30",
];

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export default function ReineBlancheApp() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Catalog filter
  const [catalogFilter, setCatalogFilter] = useState<"all" | RecordKind>("all");

  // Booking form state
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    CATALOG_SERVICES[0].id
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getTomorrowIso);
  const [scheduledTime, setScheduledTime] = useState("10:30");
  const [quantity, setQuantity] = useState<number>(1);
  const [clientProfile, setClientProfile] = useState<
    "adult" | "child" | "duo" | "student"
  >("adult");
  const [deliveryZone, setDeliveryZone] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Live tracker state
  const [trackInput, setTrackInput] = useState("");
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState<string | null>(null);
  const [trackResult, setTrackResult] = useState<LookupRecord | null>(null);

  // Inquiry form state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqSubject, setInqSubject] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState(false);

  const t = DICTIONARIES[locale];

  const selectedService = useMemo(
    () =>
      CATALOG_SERVICES.find((s) => s.id === selectedServiceId) ??
      CATALOG_SERVICES[0],
    [selectedServiceId]
  );

  const filteredServices = useMemo(() => {
    if (catalogFilter === "all") return CATALOG_SERVICES;
    return CATALOG_SERVICES.filter((s) => s.recordKind === catalogFilter);
  }, [catalogFilter]);

  const estimatedTotal = selectedService.priceXaf * quantity;

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setReceipt(null);
    setBookingError(null);
    const svc = CATALOG_SERVICES.find((s) => s.id === serviceId);
    if (svc?.recordKind === "academy") {
      setClientProfile("student");
    } else if (clientProfile === "student") {
      setClientProfile("adult");
    }
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePillarJump = (kind: RecordKind) => {
    setCatalogFilter(kind);
    const el = document.getElementById("catalogue");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);
    setBookingSubmitting(true);

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedServiceId,
          customerName,
          customerPhone,
          customerEmail,
          scheduledDate:
            selectedService.recordKind === "order" ? "" : scheduledDate,
          scheduledTime:
            selectedService.recordKind === "order" ? "" : scheduledTime,
          quantity,
          clientProfile,
          deliveryZone:
            selectedService.recordKind === "order" ? deliveryZone : "",
          notes,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setBookingError(
          json.error ??
            (locale === "fr"
              ? "Impossible d'enregistrer votre demande."
              : "Could not submit your request.")
        );
        return;
      }

      setReceipt({
        refCode: json.refCode,
        recordKind: json.recordKind,
        itemTitle: json.itemTitle,
        itemTitleEn: json.itemTitleEn,
        quantity: json.quantity,
        amountXaf: json.amountXaf,
        status: json.status,
        whatsappUrl: json.whatsappUrl,
      });
      setTrackInput(json.refCode);
    } catch {
      setBookingError(
        locale === "fr"
          ? "Erreur réseau. Veuillez réessayer ou utiliser WhatsApp."
          : "Network error. Please retry or message us on WhatsApp."
      );
    } finally {
      setBookingSubmitting(false);
    }
  };

  const handleCopyRef = async (ref: string) => {
    try {
      await navigator.clipboard.writeText(ref);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const runLookup = async (refValue: string) => {
    const cleanRef = refValue.trim();
    if (!cleanRef) return;
    setTrackLoading(true);
    setTrackError(null);
    setTrackResult(null);

    try {
      const res = await fetch(
        `/api/records/lookup?ref=${encodeURIComponent(cleanRef)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok || !json.record) {
        setTrackError(t.tracker.notFound);
        return;
      }
      setTrackResult(json.record as LookupRecord);
    } catch {
      setTrackError(t.tracker.notFound);
    } finally {
      setTrackLoading(false);
    }
  };

  const handleTrackerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runLookup(trackInput);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(false);
    setInqLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName: inqName,
          senderPhone: inqPhone,
          senderEmail: inqEmail,
          subject: inqSubject,
          message: inqMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInqError(
          json.error ??
            (locale === "fr"
              ? "Impossible d'envoyer votre message."
              : "Could not send your message.")
        );
        return;
      }
      setInqSuccess(true);
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqSubject("");
      setInqMessage("");
    } catch {
      setInqError(
        locale === "fr"
          ? "Erreur réseau. Veuillez réessayer."
          : "Network error. Please try again."
      );
    } finally {
      setInqLoading(false);
    }
  };

  const statusBadgeClass = (status?: string) => {
    switch (status) {
      case "confirmed":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "completed":
        return "bg-[#F4EAE4] text-[#1D1514] border-[#C28C65]/40";
      case "cancelled":
        return "bg-rose-50 text-rose-800 border-rose-200";
      default:
        return "bg-amber-50 text-amber-900 border-amber-200";
    }
  };

  const pillarImages = [
    "/images/facial-care.jpg",
    "/images/beauty-academy.jpg",
    "/images/hero-spa.jpg",
  ];

  const pillarIcons = [Sparkles, GraduationCap, Package];

  return (
    <div className="min-h-screen bg-[#FCF9F5] text-[#1D1514]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#1D1514]/10 bg-[#FCF9F5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C28C65]/60 bg-[#1D1514] text-[#FCF9F5] font-display text-lg font-semibold tracking-wider transition-transform group-hover:scale-105">
              RB
            </div>
            <div className="leading-tight">
              <p className="font-display text-xl font-semibold tracking-wide text-[#1D1514]">
                Reine Blanche
              </p>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#C28C65]">
                Officiel · Akwa, Douala
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#1D1514]/80 lg:flex">
            <a
              href="#univers"
              className="transition-colors hover:text-[#C28C65]"
            >
              {t.nav.pillars}
            </a>
            <a
              href="#catalogue"
              className="transition-colors hover:text-[#C28C65]"
            >
              {t.nav.catalog}
            </a>
            <a
              href="#reserver"
              className="transition-colors hover:text-[#C28C65]"
            >
              {t.nav.book}
            </a>
            <a
              href="#suivi"
              className="transition-colors hover:text-[#C28C65]"
            >
              {t.nav.track}
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-[#C28C65]"
            >
              {t.nav.location}
            </a>
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2.5">
            {/* Bilingual FR | EN Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full border border-[#1D1514]/15 bg-[#F4EAE4]/80 p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLocale("fr")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  locale === "fr"
                    ? "bg-[#1D1514] text-[#FCF9F5] shadow-xs"
                    : "text-[#1D1514]/70 hover:text-[#1D1514]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  locale === "en"
                    ? "bg-[#1D1514] text-[#FCF9F5] shadow-xs"
                    : "text-[#1D1514]/70 hover:text-[#1D1514]"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/admin"
              className="hidden items-center gap-1.5 rounded-full border border-[#1D1514]/15 px-3 py-1.5 text-xs font-medium text-[#1D1514]/80 transition-colors hover:border-[#C28C65] hover:text-[#C28C65] sm:inline-flex"
            >
              <Lock className="h-3.5 w-3.5" />
              {t.nav.admin}
            </Link>

            <a
              href="#reserver"
              className="hidden rounded-full bg-[#1D1514] px-4 py-2 text-xs font-semibold tracking-wide text-[#FCF9F5] transition-colors hover:bg-[#C28C65] sm:inline-flex"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1D1514]/15 text-[#1D1514] lg:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="border-t border-[#1D1514]/10 bg-[#FCF9F5] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="#univers"
                onClick={() => setMobileNavOpen(false)}
                className="py-1 text-[#1D1514]"
              >
                {t.nav.pillars}
              </a>
              <a
                href="#catalogue"
                onClick={() => setMobileNavOpen(false)}
                className="py-1 text-[#1D1514]"
              >
                {t.nav.catalog}
              </a>
              <a
                href="#reserver"
                onClick={() => setMobileNavOpen(false)}
                className="py-1 text-[#1D1514]"
              >
                {t.nav.book}
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileNavOpen(false)}
                className="py-1 text-[#1D1514]"
              >
                {t.nav.track}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileNavOpen(false)}
                className="py-1 text-[#1D1514]"
              >
                {t.nav.location}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileNavOpen(false)}
                className="inline-flex items-center gap-2 py-1 text-[#C28C65]"
              >
                <Lock className="h-3.5 w-3.5" />
                {t.nav.admin}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-[#1D1514]/10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C28C65]/40 bg-[#F4EAE4] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1D1514]">
              <Sparkles className="h-3.5 w-3.5 text-[#C28C65]" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#1D1514] sm:text-5xl lg:text-6xl">
              {t.hero.titleLine1}{" "}
              <span className="italic font-normal text-[#C28C65]">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#1D1514]/75 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#reserver"
                className="inline-flex items-center gap-2 rounded-full bg-[#1D1514] px-7 py-3.5 text-sm font-semibold text-[#FCF9F5] shadow-sm transition-all hover:bg-[#C28C65]"
              >
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#catalogue"
                className="inline-flex items-center gap-2 rounded-full border border-[#1D1514]/20 bg-[#FCF9F5] px-6 py-3.5 text-sm font-semibold text-[#1D1514] transition-colors hover:border-[#C28C65] hover:bg-[#F4EAE4]/60"
              >
                {t.hero.secondaryCta}
              </a>
            </div>

            {/* Verified Trust Bar */}
            <div className="grid grid-cols-1 gap-3 border-t border-[#1D1514]/10 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#1D1514]/80">
                <Car className="h-4 w-4 shrink-0 text-[#C28C65]" />
                <span>{t.hero.trustParking}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#1D1514]/80">
                <HeartHandshake className="h-4 w-4 shrink-0 text-[#C28C65]" />
                <span>{t.hero.trustFamily}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#1D1514]/80">
                <MapPin className="h-4 w-4 shrink-0 text-[#C28C65]" />
                <span>{t.hero.trustAddress}</span>
              </div>
            </div>
          </div>

          {/* Hero Photography */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#1D1514]/10 bg-[#F4EAE4] shadow-xl">
              <img
                src="/images/hero-spa.jpg"
                alt="Reine Blanche Officiel Day Spa & Beauty Institute Akwa Douala"
                className="h-[420px] w-full object-cover sm:h-[520px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1514]/70 via-[#1D1514]/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[#FCF9F5]/20 bg-[#1D1514]/75 p-4 text-[#FCF9F5] backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C28C65]">
                    {t.hero.cardCaption}
                  </p>
                  <p className="font-display text-xl font-medium">
                    {t.hero.cardHighlight}
                  </p>
                </div>
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C28C65] px-4 py-2 text-xs font-semibold text-[#FCF9F5] transition-colors hover:bg-[#FCF9F5] hover:text-[#1D1514]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Revenue Pillars Showcase */}
      <section id="univers" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C28C65]">
              {t.pillars.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#1D1514] sm:text-4xl lg:text-5xl">
              {t.pillars.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#1D1514]/70 sm:text-base">
              {t.pillars.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {t.pillars.items.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? Sparkles;
              return (
                <article
                  key={pillar.tag}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#1D1514]/10 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-[#C28C65]/50 hover:shadow-lg"
                >
                  <div className="relative h-60 overflow-hidden bg-[#F4EAE4]">
                    <img
                      src={pillarImages[idx]}
                      alt={pillar.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#FCF9F5]/95 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#1D1514] backdrop-blur-xs">
                      <Icon className="h-3.5 w-3.5 text-[#C28C65]" />
                      {pillar.tag}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-2xl font-semibold leading-snug text-[#1D1514]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#1D1514]/70">
                        {pillar.desc}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#1D1514]/10 pt-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#C28C65]">
                        {pillar.metric}
                      </span>
                      <button
                        type="button"
                        onClick={() => handlePillarJump(pillar.kind)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1514] transition-colors hover:text-[#C28C65]"
                      >
                        {pillar.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable Services, Academy & Cosmetics Catalog */}
      <section
        id="catalogue"
        className="border-y border-[#1D1514]/10 bg-[#F4EAE4]/55 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C28C65]">
                {t.catalog.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#1D1514] sm:text-4xl lg:text-5xl">
                {t.catalog.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#1D1514]/75 sm:text-base">
                {t.catalog.subtitle}
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="inline-flex flex-wrap gap-2">
              {(["all", "appointment", "academy", "order"] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCatalogFilter(tab)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      catalogFilter === tab
                        ? "bg-[#1D1514] text-[#FCF9F5] shadow-xs"
                        : "border border-[#1D1514]/15 bg-[#FCF9F5] text-[#1D1514]/80 hover:border-[#C28C65]"
                    }`}
                  >
                    {t.catalog.tabs[tab]}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((svc) => {
              const title = locale === "fr" ? svc.titleFr : svc.titleEn;
              const subtitle = locale === "fr" ? svc.subtitleFr : svc.subtitleEn;
              const desc =
                locale === "fr" ? svc.descriptionFr : svc.descriptionEn;
              const priceLabel =
                locale === "fr" ? svc.priceLabelFr : svc.priceLabelEn;
              const duration = locale === "fr" ? svc.durationFr : svc.durationEn;
              const badge = locale === "fr" ? svc.badgeFr : svc.badgeEn;
              const isSelected = svc.id === selectedServiceId;

              return (
                <div
                  key={svc.id}
                  className={`flex flex-col justify-between rounded-3xl border bg-[#FCF9F5] p-6 transition-all ${
                    isSelected
                      ? "border-[#C28C65] ring-2 ring-[#C28C65]/25 shadow-md"
                      : "border-[#1D1514]/10 hover:border-[#C28C65]/60 hover:shadow-md"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#F4EAE4] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1D1514]/80">
                        {t.catalog.kindLabels[svc.recordKind]}
                      </span>
                      {badge && (
                        <span className="inline-flex items-center rounded-full bg-[#1D1514] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FCF9F5]">
                          {badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-semibold leading-snug text-[#1D1514]">
                        {title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#C28C65]">
                        {subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#1D1514]/75">
                      {desc}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[#1D1514]/10 pt-4">
                    <div className="flex items-center justify-between text-xs text-[#1D1514]/70">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#C28C65]" />
                        {duration}
                      </span>
                      <span className="font-semibold text-sm text-[#1D1514]">
                        {priceLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectService(svc.id)}
                      className={`w-full rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? "bg-[#C28C65] text-[#FCF9F5]"
                          : "bg-[#1D1514] text-[#FCF9F5] hover:bg-[#C28C65]"
                      }`}
                    >
                      {t.catalog.selectCta}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Booking, Academy Enrollment & Cosmetics Order Engine */}
      <section id="reserver" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info & Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C28C65]">
                  {t.booking.eyebrow}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#1D1514] sm:text-4xl">
                  {t.booking.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#1D1514]/75">
                  {t.booking.subtitle}
                </p>
              </div>

              {/* Dynamic Tariff Summary Card */}
              <div className="rounded-3xl border border-[#1D1514]/10 bg-[#1D1514] p-6 text-[#FCF9F5] shadow-lg space-y-5">
                <div className="flex items-center justify-between border-b border-[#FCF9F5]/15 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C28C65]">
                    {t.booking.summaryTitle}
                  </span>
                  <span className="rounded-full bg-[#FCF9F5]/10 px-3 py-1 text-[11px] font-medium">
                    {t.catalog.kindLabels[selectedService.recordKind]}
                  </span>
                </div>

                <div>
                  <p className="font-display text-2xl font-medium">
                    {locale === "fr"
                      ? selectedService.titleFr
                      : selectedService.titleEn}
                  </p>
                  <p className="mt-1 text-xs text-[#FCF9F5]/70">
                    {locale === "fr"
                      ? selectedService.subtitleFr
                      : selectedService.subtitleEn}
                  </p>
                </div>

                <div className="flex items-baseline justify-between border-t border-[#FCF9F5]/15 pt-4">
                  <div>
                    <p className="text-xs text-[#FCF9F5]/70">
                      {t.booking.summaryTotal}
                    </p>
                    <p className="text-[11px] text-[#C28C65]">
                      {formatXaf(selectedService.priceXaf, locale)} × {quantity}
                    </p>
                  </div>
                  <p className="font-display text-3xl font-semibold text-[#FCF9F5]">
                    {formatXaf(estimatedTotal, locale)}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-[#FCF9F5]/65">
                  {t.booking.summaryServerNote}
                </p>
              </div>
            </div>

            {/* Right Interactive Form or Confirmation Receipt */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#1D1514]/10 bg-white p-6 shadow-sm sm:p-8">
                {receipt ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#1D1514]">
                          {t.booking.successTitle}
                        </h3>
                        <p className="mt-1 text-sm text-[#1D1514]/75">
                          {t.booking.successSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#C28C65]/40 bg-[#F4EAE4]/60 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C28C65]">
                        {t.booking.refLabel}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-2xl font-bold tracking-wider text-[#1D1514]">
                          {receipt.refCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyRef(receipt.refCode)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1D1514]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1D1514] hover:border-[#C28C65]"
                        >
                          {copiedRef ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              {t.booking.copied}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              {t.booking.copyRef}
                            </>
                          )}
                        </button>
                      </div>

                      <div className="mt-4 grid gap-2 border-t border-[#1D1514]/10 pt-4 text-sm sm:grid-cols-2">
                        <div>
                          <span className="text-xs text-[#1D1514]/60">
                            {t.tracker.fields.service}:
                          </span>
                          <p className="font-medium text-[#1D1514]">
                            {locale === "fr"
                              ? receipt.itemTitle
                              : receipt.itemTitleEn ?? receipt.itemTitle}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-[#1D1514]/60">
                            {t.tracker.fields.amount}:
                          </span>
                          <p className="font-semibold text-[#1D1514]">
                            {formatXaf(receipt.amountXaf, locale)} (×
                            {receipt.quantity})
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={receipt.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {t.booking.whatsappCta}
                      </a>
                      <button
                        type="button"
                        onClick={() => setReceipt(null)}
                        className="rounded-full border border-[#1D1514]/20 px-6 py-3.5 text-sm font-semibold text-[#1D1514] hover:border-[#C28C65]"
                      >
                        {t.booking.newBookingCta}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                        {t.booking.serviceLabel}
                      </label>
                      <select
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm font-medium text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                      >
                        {CATALOG_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {(locale === "fr" ? svc.titleFr : svc.titleEn) +
                              " — " +
                              formatXaf(svc.priceXaf, locale)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                          {t.booking.nameLabel} *
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder={t.booking.namePlaceholder}
                          className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                          {t.booking.phoneLabel} *
                        </label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder={t.booking.phonePlaceholder}
                          className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                          {t.booking.emailLabel}
                        </label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder={t.booking.emailPlaceholder}
                          className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                          {selectedService.recordKind === "order"
                            ? t.booking.qtyLabelOrder
                            : selectedService.recordKind === "academy"
                              ? t.booking.qtyLabelAcademy
                              : t.booking.qtyLabelAppointment}
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={20}
                          value={quantity}
                          onChange={(e) =>
                            setQuantity(
                              Math.max(1, Math.min(20, Number(e.target.value) || 1))
                            )
                          }
                          className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                        />
                      </div>
                    </div>

                    {selectedService.recordKind !== "order" ? (
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                            {t.booking.dateLabel}
                          </label>
                          <input
                            type="date"
                            value={scheduledDate}
                            onChange={(e) => setScheduledDate(e.target.value)}
                            className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-3.5 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                            {t.booking.timeLabel}
                          </label>
                          <select
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                            className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-3.5 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                          >
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                            {t.booking.profileLabel}
                          </label>
                          <select
                            value={clientProfile}
                            onChange={(e) =>
                              setClientProfile(
                                e.target.value as
                                  | "adult"
                                  | "child"
                                  | "duo"
                                  | "student"
                              )
                            }
                            className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-3.5 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                          >
                            <option value="adult">
                              {t.booking.profiles.adult}
                            </option>
                            <option value="child">
                              {t.booking.profiles.child}
                            </option>
                            <option value="duo">{t.booking.profiles.duo}</option>
                            <option value="student">
                              {t.booking.profiles.student}
                            </option>
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                          {t.booking.deliveryLabel}
                        </label>
                        <input
                          type="text"
                          value={deliveryZone}
                          onChange={(e) => setDeliveryZone(e.target.value)}
                          placeholder={t.booking.deliveryPlaceholder}
                          className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                        {t.booking.notesLabel}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t.booking.notesPlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                      />
                    </div>

                    {bookingError && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                        {bookingError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={bookingSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1D1514] px-6 py-4 text-sm font-semibold text-[#FCF9F5] transition-colors hover:bg-[#C28C65] disabled:opacity-60"
                    >
                      <Calendar className="h-4 w-4" />
                      {bookingSubmitting
                        ? t.booking.submitLoading
                        : `${t.booking.submitIdle} · ${formatXaf(estimatedTotal, locale)}`}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Booking & Order Tracker */}
      <section
        id="suivi"
        className="border-y border-[#1D1514]/10 bg-[#F4EAE4]/50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C28C65]">
              {t.tracker.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#1D1514] sm:text-4xl">
              {t.tracker.title}
            </h2>
            <p className="text-sm text-[#1D1514]/70">{t.tracker.subtitle}</p>
          </div>

          <form
            onSubmit={handleTrackerSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1D1514]/45" />
              <input
                type="text"
                value={trackInput}
                onChange={(e) => setTrackInput(e.target.value)}
                placeholder={t.tracker.inputPlaceholder}
                className="w-full rounded-full border border-[#1D1514]/15 bg-white py-3.5 pl-11 pr-5 text-sm font-medium text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={trackLoading}
              className="rounded-full bg-[#1D1514] px-8 py-3.5 text-sm font-semibold text-[#FCF9F5] transition-colors hover:bg-[#C28C65] disabled:opacity-60"
            >
              {trackLoading ? t.tracker.searching : t.tracker.searchCta}
            </button>
          </form>

          {/* Demo Reference Chip */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#1D1514]/70">
            <span>{t.tracker.demoLabel}</span>
            <button
              type="button"
              onClick={() => {
                setTrackInput(DEMO_TRACKING_REF);
                void runLookup(DEMO_TRACKING_REF);
              }}
              className="rounded-full border border-[#C28C65]/50 bg-[#FCF9F5] px-3 py-1 font-mono text-xs font-semibold text-[#1D1514] transition-colors hover:bg-[#C28C65] hover:text-[#FCF9F5]"
            >
              {DEMO_TRACKING_REF}
            </button>
          </div>

          {trackError && (
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-center text-sm text-rose-800">
              {trackError}
            </div>
          )}

          {trackResult && (
            <div className="mt-6 rounded-3xl border border-[#1D1514]/10 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1514]/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1D1514]/55">
                    {t.tracker.fields.ref}
                  </p>
                  <p className="font-mono text-lg font-bold text-[#1D1514]">
                    {trackResult.ref_code ?? trackInput.toUpperCase()}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${statusBadgeClass(trackResult.status)}`}
                >
                  {t.tracker.statusLabels[trackResult.status ?? "pending"] ??
                    trackResult.status}
                </span>
              </div>

              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-xs text-[#1D1514]/55">
                    {t.tracker.fields.client}
                  </p>
                  <p className="font-medium text-[#1D1514]">
                    {trackResult.customer_name ?? "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#1D1514]/55">
                    {t.tracker.fields.service}
                  </p>
                  <p className="font-medium text-[#1D1514]">
                    {trackResult.item_title ?? "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#1D1514]/55">
                    {t.tracker.fields.schedule}
                  </p>
                  <p className="font-medium text-[#1D1514]">
                    {trackResult.scheduled_date
                      ? `${trackResult.scheduled_date}${trackResult.scheduled_time ? ` · ${trackResult.scheduled_time}` : ""}`
                      : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#1D1514]/55">
                    {t.tracker.fields.amount}
                  </p>
                  <p className="font-semibold text-[#C28C65]">
                    {typeof trackResult.amount_xaf === "number"
                      ? formatXaf(trackResult.amount_xaf, locale)
                      : "—"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Akwa Location & Concierge Inquiry Form */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Location Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C28C65]">
                  {t.location.eyebrow}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#1D1514] sm:text-4xl">
                  {t.location.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#1D1514]/75">
                  {t.location.subtitle}
                </p>
              </div>

              <div className="space-y-4 rounded-3xl border border-[#1D1514]/10 bg-[#F4EAE4]/55 p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C28C65]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1514]/60">
                      {t.location.addressLabel}
                    </p>
                    <p className="text-sm font-semibold text-[#1D1514]">
                      {t.location.addressValue}
                    </p>
                    <p className="mt-0.5 text-xs text-[#C28C65] font-medium">
                      {t.location.landmarkValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#1D1514]/10 pt-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C28C65]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1514]/60">
                      {t.location.hoursLabel}
                    </p>
                    <p className="text-sm text-[#1D1514]">
                      {t.location.hoursValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#1D1514]/10 pt-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C28C65]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1514]/60">
                      {t.location.phoneLabel}
                    </p>
                    <a
                      href={WHATSAPP_BASE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-[#1D1514] hover:text-[#C28C65]"
                    >
                      {WHATSAPP_NUMBER_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#1D1514]/10 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1514]/60">
                    {t.location.amenitiesTitle}
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {t.location.amenities.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[#1D1514]/85"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#C28C65]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Concierge Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#1D1514]/10 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-6 space-y-1.5">
                  <h3 className="font-display text-2xl font-semibold text-[#1D1514]">
                    {t.location.formTitle}
                  </h3>
                  <p className="text-sm text-[#1D1514]/70">
                    {t.location.formSubtitle}
                  </p>
                </div>

                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                        {t.location.nameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                        {t.location.phoneLabelForm} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                        {t.location.emailLabel}
                      </label>
                      <input
                        type="email"
                        value={inqEmail}
                        onChange={(e) => setInqEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                        {t.location.subjectLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={inqSubject}
                        onChange={(e) => setInqSubject(e.target.value)}
                        placeholder={t.location.subjectPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1D1514]/75">
                      {t.location.messageLabel} *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      placeholder={t.location.messagePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[#1D1514]/15 bg-[#FCF9F5] px-4 py-3 text-sm text-[#1D1514] focus:border-[#C28C65] focus:outline-none"
                    />
                  </div>

                  {inqError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                      {inqError}
                    </div>
                  )}

                  {inqSuccess && (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{t.location.sentSuccess}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={inqLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D1514] px-7 py-3.5 text-sm font-semibold text-[#FCF9F5] transition-colors hover:bg-[#C28C65] disabled:opacity-60"
                  >
                    <Mail className="h-4 w-4" />
                    {inqLoading ? t.location.sendLoading : t.location.sendIdle}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="border-t border-[#1D1514]/10 bg-[#1D1514] text-[#FCF9F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C28C65] text-[#C28C65] font-display text-lg font-semibold">
                  RB
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold tracking-wide">
                    Reine Blanche Officiel
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C28C65]">
                    Reine Blanche Akwa · Douala
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#FCF9F5]/70">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C28C65]">
                {t.footer.quickLinks}
              </p>
              <ul className="space-y-2 text-sm text-[#FCF9F5]/75">
                <li>
                  <a href="#univers" className="hover:text-[#C28C65]">
                    {t.nav.pillars}
                  </a>
                </li>
                <li>
                  <a href="#catalogue" className="hover:text-[#C28C65]">
                    {t.nav.catalog}
                  </a>
                </li>
                <li>
                  <a href="#reserver" className="hover:text-[#C28C65]">
                    {t.nav.book}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-[#C28C65]">
                    {t.nav.track}
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="text-[#C28C65] hover:underline">
                    {t.footer.portalLink}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C28C65]">
                {t.footer.contactTitle}
              </p>
              <p className="text-sm text-[#FCF9F5]/80">
                Quartier Émilie Saker, Avenue King Akwa
                <br />
                Face Le Glacier Moderne, Douala, Cameroun
              </p>
              <p className="text-sm font-semibold text-[#FCF9F5]">
                WhatsApp : {WHATSAPP_NUMBER_DISPLAY}
              </p>
              <div className="flex items-center gap-2 text-xs text-[#FCF9F5]/65">
                <Users className="h-3.5 w-3.5 text-[#C28C65]" />
                <span>
                  {t.hero.trustParking} · {t.hero.trustFamily}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#FCF9F5]/10 pt-6 text-xs text-[#FCF9F5]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Reine Blanche Officiel (Reine Blanche
              Akwa). {t.footer.rights}
            </p>
            <p>Avenue King Akwa · Douala, Cameroun</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={WHATSAPP_BASE_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Reine Blanche Akwa"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">{WHATSAPP_NUMBER_DISPLAY}</span>
      </a>
    </div>
  );
}
