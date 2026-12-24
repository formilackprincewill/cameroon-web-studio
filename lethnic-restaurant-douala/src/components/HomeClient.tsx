"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  BUSINESS_PROFILE,
  ORDER_OFFERINGS,
  TABLE_OFFERINGS,
  TIME_SLOTS,
  computeServerTotalXaf,
  formatXaf,
  type RecordKind,
  type RecordStatus,
} from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

interface CreatedRecord {
  reference_code: string;
  record_kind: RecordKind;
  item_title: string;
  scheduled_date: string;
  scheduled_time: string;
  quantity: number;
  total_xaf: number;
  status: RecordStatus;
  customer_name: string;
  customer_phone: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code?: string;
  record_kind?: RecordKind;
  customer_name?: string;
  item_title?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  quantity?: number;
  total_xaf?: number;
  status?: RecordStatus;
  notes?: string | null;
}

function getDefaultDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function statusPillClasses(status?: string): string {
  switch (status) {
    case "confirmed":
      return "bg-[#1F3B2C]/15 text-[#1F3B2C] border-[#1F3B2C]/30";
    case "completed":
      return "bg-emerald-900/15 text-emerald-900 border-emerald-900/25";
    case "cancelled":
      return "bg-red-900/10 text-red-800 border-red-800/25";
    default:
      return "bg-[#C27238]/15 text-[#9E5927] border-[#C27238]/35";
  }
}

export function HomeClient() {
  const { lang, setLang } = useLanguage();
  const t = getDictionary(lang);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dual-mode Booking / Order Engine state
  const [mode, setMode] = useState<RecordKind>("table");
  const [selectedTableId, setSelectedTableId] = useState<string>(
    TABLE_OFFERINGS[0].id
  );
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    ORDER_OFFERINGS[0].id
  );
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>("13:00");
  const [quantity, setQuantity] = useState<number>(2);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [submittingRecord, setSubmittingRecord] = useState(false);
  const [recordError, setRecordError] = useState<string | null>(null);
  const [createdRecord, setCreatedRecord] = useState<CreatedRecord | null>(
    null
  );
  const [copiedRef, setCopiedRef] = useState(false);

  // Live Tracker state
  const [lookupInput, setLookupInput] = useState<string>("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Inquiry form state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqSubject, setInqSubject] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqSubmitting, setInqSubmitting] = useState(false);
  const [inqSuccess, setInqSuccess] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);

  const activeOfferings = mode === "table" ? TABLE_OFFERINGS : ORDER_OFFERINGS;
  const activeItemId = mode === "table" ? selectedTableId : selectedOrderId;

  const activeItem = useMemo(() => {
    return (
      activeOfferings.find((item) => item.id === activeItemId) ??
      activeOfferings[0]
    );
  }, [activeOfferings, activeItemId]);

  const estimatedTotal = useMemo(() => {
    return computeServerTotalXaf(activeItem, quantity);
  }, [activeItem, quantity]);

  const handleModeSwitch = (nextMode: RecordKind) => {
    setMode(nextMode);
    setRecordError(null);
    setCreatedRecord(null);
    if (nextMode === "table") {
      const target =
        TABLE_OFFERINGS.find((o) => o.id === selectedTableId) ??
        TABLE_OFFERINGS[0];
      setQuantity(Math.max(2, target.minQuantity));
    } else {
      setQuantity(1);
    }
  };

  const handleSelectItem = (itemId: string) => {
    setRecordError(null);
    if (mode === "table") {
      setSelectedTableId(itemId);
      const found = TABLE_OFFERINGS.find((o) => o.id === itemId);
      if (found) {
        if (quantity < found.minQuantity) setQuantity(found.minQuantity);
        if (quantity > found.maxQuantity) setQuantity(found.maxQuantity);
      }
    } else {
      setSelectedOrderId(itemId);
    }
  };

  const jumpToReserve = (nextMode: RecordKind, itemId?: string) => {
    setMode(nextMode);
    setCreatedRecord(null);
    setRecordError(null);
    if (nextMode === "table" && itemId) {
      setSelectedTableId(itemId);
      const found = TABLE_OFFERINGS.find((o) => o.id === itemId);
      if (found) {
        setQuantity(Math.max(2, found.minQuantity));
      }
    } else if (nextMode === "order" && itemId) {
      setSelectedOrderId(itemId);
      setQuantity(1);
    }
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRecordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecordError(null);
    setSubmittingRecord(true);

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          record_kind: mode,
          item_id: activeItem.id,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          quantity,
          notes,
          lang,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setRecordError(json.error || t.booking.errorGeneric);
      } else {
        setCreatedRecord(json.record as CreatedRecord);
      }
    } catch {
      setRecordError(t.booking.errorGeneric);
    } finally {
      setSubmittingRecord(false);
    }
  };

  const handleCopyRef = async (refCode: string) => {
    try {
      await navigator.clipboard.writeText(refCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const runLookup = async (refOverride?: string) => {
    const query = (refOverride ?? lookupInput).trim().toUpperCase();
    if (!query) return;
    if (refOverride) setLookupInput(query);
    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await fetch(
        `/api/records/lookup?ref=${encodeURIComponent(query)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok || !json.record) {
        setLookupError(t.tracker.notFound);
      } else {
        setLookupResult(json.record as LookupRecord);
      }
    } catch {
      setLookupError(t.tracker.notFound);
    } finally {
      setLookupLoading(false);
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(false);
    setInqSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: inqName,
          phone: inqPhone,
          email: inqEmail,
          subject: inqSubject,
          message: inqMessage,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInqError(json.error || t.contact.error);
      } else {
        setInqSuccess(true);
        setInqName("");
        setInqPhone("");
        setInqEmail("");
        setInqSubject("");
        setInqMessage("");
      }
    } catch {
      setInqError(t.contact.error);
    } finally {
      setInqSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-[#181311]">
      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-50 border-b border-[#181311]/10 bg-[#FAF7F1]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C27238]/50 bg-[#181311] text-[#FAF7F1] transition-transform duration-300 group-hover:scale-105">
              <span className="font-serif text-lg font-semibold tracking-wider text-[#C27238]">
                E
              </span>
            </div>
            <div>
              <p className="font-serif text-xl font-semibold leading-none tracking-wide text-[#181311]">
                L&apos;ETHNIC
              </p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C27238]">
                Bonapriso · Douala
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#181311]/80 lg:flex">
            <a href="#brunch" className="transition hover:text-[#C27238]">
              {t.nav.brunch}
            </a>
            <a href="#carte" className="transition hover:text-[#C27238]">
              {t.nav.menu}
            </a>
            <a href="#reserver" className="transition hover:text-[#C27238]">
              {t.nav.reserve}
            </a>
            <a href="#suivi" className="transition hover:text-[#C27238]">
              {t.nav.track}
            </a>
            <a href="#contact" className="transition hover:text-[#C27238]">
              {t.nav.contact}
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {/* Bilingual FR | EN Toggle */}
            <div
              className="flex items-center rounded-full border border-[#181311]/15 bg-[#F3ECE0] p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "fr"
                    ? "bg-[#181311] text-[#FAF7F1]"
                    : "text-[#181311]/70 hover:text-[#181311]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "en"
                    ? "bg-[#181311] text-[#FAF7F1]"
                    : "text-[#181311]/70 hover:text-[#181311]"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#181311]/15 px-3.5 py-2 text-xs font-semibold text-[#181311]/80 transition hover:border-[#1F3B2C] hover:text-[#1F3B2C]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.nav.admin}
            </Link>

            <button
              type="button"
              onClick={() => jumpToReserve("table")}
              className="inline-flex items-center gap-2 rounded-full bg-[#C27238] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F1] shadow-sm transition hover:bg-[#9E5927]"
            >
              {t.nav.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="flex items-center rounded-full border border-[#181311]/15 bg-[#F3ECE0] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2 py-1 ${
                  lang === "fr"
                    ? "bg-[#181311] text-[#FAF7F1]"
                    : "text-[#181311]/70"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2 py-1 ${
                  lang === "en"
                    ? "bg-[#181311] text-[#FAF7F1]"
                    : "text-[#181311]/70"
                }`}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="rounded-lg border border-[#181311]/15 p-2 text-[#181311]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#181311]/10 bg-[#FAF7F1] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="#brunch"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                {t.nav.brunch}
              </a>
              <a
                href="#carte"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                {t.nav.menu}
              </a>
              <a
                href="#reserver"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                {t.nav.reserve}
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                {t.nav.track}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                {t.nav.contact}
              </a>
              <div className="flex items-center gap-3 pt-2">
                <Link
                  href="/admin"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#181311]/20 py-2.5 text-xs font-semibold"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t.nav.admin}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    jumpToReserve("table");
                  }}
                  className="flex-1 rounded-full bg-[#C27238] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F1]"
                >
                  {t.nav.cta}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#181311] text-[#FAF7F1]">
        <img
          src="/images/hero-ethnic.jpg"
          alt="L'Ethnic Restaurant Bonapriso Douala dining room and Pan-African gastronomy"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#181311] via-[#181311]/70 to-[#181311]/45" />

        <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C27238]/50 bg-[#181311]/75 px-4 py-1.5 text-xs font-medium tracking-wide text-[#FAF7F1] backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 fill-[#C27238] text-[#C27238]" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-[#FAF7F1] sm:text-6xl lg:text-7xl">
              {t.hero.titleLine1}
              <span className="block italic text-[#E7B183]">
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F1]/85 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => jumpToReserve("table")}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C27238] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FAF7F1] shadow-lg transition hover:bg-[#9E5927]"
              >
                <Calendar className="h-4 w-4" />
                {t.hero.ctaTable}
              </button>
              <button
                type="button"
                onClick={() => jumpToReserve("order")}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF7F1]/35 bg-[#FAF7F1]/10 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FAF7F1] backdrop-blur-sm transition hover:bg-[#FAF7F1]/20"
              >
                <UtensilsCrossed className="h-4 w-4" />
                {t.hero.ctaOrder}
              </button>
            </div>
          </div>

          {/* Editorial Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[#FAF7F1]/15 pt-8 sm:grid-cols-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#E7B183]">
                {t.hero.stat1Label}
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#FAF7F1]">
                {t.hero.stat1Value}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#E7B183]">
                {t.hero.stat2Label}
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#FAF7F1]">
                {t.hero.stat2Value}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#E7B183]">
                {t.hero.stat3Label}
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#FAF7F1]">
                {t.hero.stat3Value}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#E7B183]">
                {t.hero.stat4Label}
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#FAF7F1]">
                {t.hero.stat4Value}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pan-African Fine Dining & Sunday Brunch Spotlight */}
      <section id="brunch" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#181311]/10 bg-[#181311] shadow-2xl">
              <img
                src="/images/sunday-brunch.jpg"
                alt="Sunday Brunch and Pan-African feast at L'Ethnic Restaurant Bonapriso"
                className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[500px]"
              />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-[#C27238]/35 bg-[#181311]/95 px-5 py-4 text-[#FAF7F1] shadow-xl backdrop-blur-md sm:left-8 sm:right-auto sm:max-w-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E7B183]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Sunday Brunch · 15 000 XAF</span>
              </div>
              <p className="mt-1 text-sm text-[#FAF7F1]/85">
                {t.spotlight.imgCaption}
              </p>
            </div>
          </div>

          <div className="pt-4 lg:col-span-6 lg:pt-0">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C27238]">
              {t.spotlight.tag}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#181311] sm:text-5xl">
              {t.spotlight.title}
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-[#181311]/85">
              {t.spotlight.lead}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4A3E38]">
              {t.spotlight.body}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#181311]/10 bg-[#F3ECE0]/70 p-4">
                <p className="font-serif text-lg font-semibold text-[#1F3B2C]">
                  {t.spotlight.highlight1Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A3E38]">
                  {t.spotlight.highlight1Desc}
                </p>
              </div>
              <div className="rounded-2xl border border-[#181311]/10 bg-[#F3ECE0]/70 p-4">
                <p className="font-serif text-lg font-semibold text-[#1F3B2C]">
                  {t.spotlight.highlight2Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A3E38]">
                  {t.spotlight.highlight2Desc}
                </p>
              </div>
              <div className="rounded-2xl border border-[#181311]/10 bg-[#F3ECE0]/70 p-4">
                <p className="font-serif text-lg font-semibold text-[#1F3B2C]">
                  {t.spotlight.highlight3Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A3E38]">
                  {t.spotlight.highlight3Desc}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => jumpToReserve("table", "sunday-brunch")}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1F3B2C] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FAF7F1] shadow-md transition hover:bg-[#181311]"
              >
                {t.spotlight.ctaBrunch}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="editorial-divider mx-auto max-w-5xl" />

      {/* Signature Menu Showcase */}
      <section id="carte" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C27238]">
            {t.menu.tag}
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-[#181311] sm:text-5xl">
            {t.menu.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4A3E38] sm:text-base">
            {t.menu.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ORDER_OFFERINGS.map((dish) => (
            <article
              key={dish.id}
              className="group flex flex-col justify-between rounded-3xl border border-[#181311]/10 bg-white/80 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C27238]/40 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#1F3B2C]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1F3B2C]">
                    {lang === "fr" ? dish.originFr : dish.originEn}
                  </span>
                  {(dish.badgeFr || dish.badgeEn) && (
                    <span className="rounded-full bg-[#C27238]/15 px-3 py-1 text-[11px] font-semibold text-[#9E5927]">
                      {lang === "fr" ? dish.badgeFr : dish.badgeEn}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#181311]">
                  {lang === "fr" ? dish.titleFr : dish.titleEn}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A3E38]">
                  {lang === "fr" ? dish.subtitleFr : dish.subtitleEn}
                </p>
              </div>

              <div className="mt-6 flex items-end justify-between border-t border-[#181311]/10 pt-5">
                <div>
                  <p className="font-serif text-2xl font-bold text-[#181311]">
                    {formatXaf(dish.priceXaf, lang)}
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-[#4A3E38]/80">
                    {t.menu.perPortion}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToReserve("order", dish.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#181311] px-4 py-2.5 text-xs font-semibold text-[#FAF7F1] transition hover:bg-[#C27238]"
                >
                  {t.menu.orderDish}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dual-Mode Booking & Takeaway Engine */}
      <section
        id="reserver"
        className="bg-[#1F3B2C] py-20 text-[#FAF7F1] sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E7B183]">
              {t.booking.tag}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#FAF7F1] sm:text-5xl">
              {t.booking.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF7F1]/80 sm:text-base">
              {t.booking.subtitle}
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="mx-auto mt-10 flex max-w-xl rounded-full border border-[#FAF7F1]/20 bg-[#181311]/40 p-1.5">
            <button
              type="button"
              onClick={() => handleModeSwitch("table")}
              className={`flex-1 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-wider transition sm:text-sm ${
                mode === "table"
                  ? "bg-[#C27238] text-[#FAF7F1] shadow"
                  : "text-[#FAF7F1]/75 hover:text-[#FAF7F1]"
              }`}
            >
              {t.booking.tabTable}
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch("order")}
              className={`flex-1 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-wider transition sm:text-sm ${
                mode === "order"
                  ? "bg-[#C27238] text-[#FAF7F1] shadow"
                  : "text-[#FAF7F1]/75 hover:text-[#FAF7F1]"
              }`}
            >
              {t.booking.tabOrder}
            </button>
          </div>

          <div className="mt-10 rounded-3xl border border-[#FAF7F1]/15 bg-[#FAF7F1] p-6 text-[#181311] shadow-2xl sm:p-10">
            {createdRecord ? (
              <div className="mx-auto max-w-2xl py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1F3B2C]/15 text-[#1F3B2C]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-serif text-3xl font-semibold text-[#181311]">
                  {t.booking.successTitle}
                </h3>
                <p className="mt-2 text-sm text-[#4A3E38]">
                  {t.booking.successSubtitle}
                </p>

                <div className="mt-6 rounded-2xl border border-[#C27238]/35 bg-[#F3ECE0] p-5 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#181311]/10 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#4A3E38]">
                        {t.booking.refLabel}
                      </p>
                      <p className="mt-0.5 font-mono text-2xl font-bold text-[#181311]">
                        {createdRecord.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyRef(createdRecord.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#181311]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#181311] transition hover:border-[#C27238]"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#1F3B2C]" />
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

                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#4A3E38]">
                        {t.tracker.itemLabel}
                      </dt>
                      <dd className="font-semibold text-[#181311]">
                        {createdRecord.item_title}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4A3E38]">
                        {t.tracker.scheduleLabel}
                      </dt>
                      <dd className="font-semibold text-[#181311]">
                        {createdRecord.scheduled_date} ·{" "}
                        {createdRecord.scheduled_time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4A3E38]">
                        {t.tracker.qtyLabel}
                      </dt>
                      <dd className="font-semibold text-[#181311]">
                        {createdRecord.quantity}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4A3E38]">
                        {t.tracker.totalLabel}
                      </dt>
                      <dd className="font-semibold text-[#C27238]">
                        {formatXaf(createdRecord.total_xaf, lang)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={createdRecord.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F3B2C] px-6 py-3.5 text-sm font-semibold text-[#FAF7F1] shadow transition hover:bg-[#181311] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.booking.whatsappBtn}
                  </a>
                  <button
                    type="button"
                    onClick={() => setCreatedRecord(null)}
                    className="w-full rounded-full border border-[#181311]/20 px-6 py-3.5 text-sm font-semibold text-[#181311] transition hover:border-[#C27238] sm:w-auto"
                  >
                    {t.booking.newBookingBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRecordSubmit} className="space-y-8">
                {/* Step 1: Select offering */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#C27238]">
                    {mode === "table"
                      ? t.booking.selectOfferingTable
                      : t.booking.selectOfferingOrder}
                  </label>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {activeOfferings.map((item) => {
                      const selected = item.id === activeItem.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectItem(item.id)}
                          className={`rounded-2xl border p-4 text-left transition ${
                            selected
                              ? "border-[#C27238] bg-[#F3ECE0] ring-2 ring-[#C27238]/30"
                              : "border-[#181311]/12 bg-white hover:border-[#C27238]/50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-serif text-lg font-semibold leading-snug text-[#181311]">
                              {lang === "fr" ? item.titleFr : item.titleEn}
                            </p>
                          </div>
                          <p className="mt-2 text-sm font-bold text-[#C27238]">
                            {formatXaf(item.priceXaf, lang)}
                            {item.perGuest && (
                              <span className="ml-1 text-xs font-normal text-[#4A3E38]">
                                / {lang === "fr" ? "pers." : "guest"}
                              </span>
                            )}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Schedule & Guest details */}
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="rec-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.booking.dateLabel}
                    </label>
                    <input
                      id="rec-date"
                      type="date"
                      required
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-white px-3.5 py-2.5 text-sm text-[#181311] focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rec-time"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.booking.timeLabel}
                    </label>
                    <select
                      id="rec-time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-white px-3.5 py-2.5 text-sm text-[#181311] focus:border-[#C27238] focus:outline-none"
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
                      htmlFor="rec-qty"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {mode === "table"
                        ? t.booking.guestsLabel
                        : t.booking.quantityLabel}
                    </label>
                    <input
                      id="rec-qty"
                      type="number"
                      min={activeItem.minQuantity}
                      max={activeItem.maxQuantity}
                      required
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(
                          Math.max(
                            activeItem.minQuantity,
                            Math.min(
                              activeItem.maxQuantity,
                              Number(e.target.value) || activeItem.minQuantity
                            )
                          )
                        )
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-white px-3.5 py-2.5 text-sm text-[#181311] focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="rec-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.booking.nameLabel} *
                    </label>
                    <input
                      id="rec-name"
                      type="text"
                      required
                      minLength={2}
                      placeholder={t.booking.namePlaceholder}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-white px-3.5 py-2.5 text-sm text-[#181311] focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rec-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.booking.phoneLabel} *
                    </label>
                    <input
                      id="rec-phone"
                      type="tel"
                      required
                      minLength={6}
                      placeholder={t.booking.phonePlaceholder}
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-white px-3.5 py-2.5 text-sm text-[#181311] focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rec-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.booking.emailLabel}
                    </label>
                    <input
                      id="rec-email"
                      type="email"
                      placeholder={t.booking.emailPlaceholder}
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-white px-3.5 py-2.5 text-sm text-[#181311] focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rec-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                  >
                    {t.booking.notesLabel}
                  </label>
                  <textarea
                    id="rec-notes"
                    rows={2}
                    placeholder={t.booking.notesPlaceholder}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-white px-3.5 py-2.5 text-sm text-[#181311] focus:border-[#C27238] focus:outline-none"
                  />
                </div>

                {recordError && (
                  <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {recordError}
                  </p>
                )}

                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#F3ECE0] p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3E38]">
                      {t.booking.totalLabel}
                    </p>
                    <p className="mt-0.5 font-serif text-3xl font-bold text-[#181311]">
                      {formatXaf(estimatedTotal, lang)}
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={submittingRecord}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C27238] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-[#FAF7F1] shadow-md transition hover:bg-[#9E5927] disabled:opacity-60 sm:w-auto"
                  >
                    {submittingRecord
                      ? t.booking.submitting
                      : mode === "table"
                      ? t.booking.submitTable
                      : t.booking.submitOrder}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Live Booking / Order Tracker */}
      <section id="suivi" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#181311]/10 bg-white/85 p-6 shadow-sm sm:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C27238]">
              {t.tracker.tag}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#181311] sm:text-4xl">
              {t.tracker.title}
            </h2>
            <p className="mt-2 text-sm text-[#4A3E38]">{t.tracker.subtitle}</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runLookup();
            }}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A3E38]/60" />
              <input
                type="text"
                value={lookupInput}
                onChange={(e) => setLookupInput(e.target.value)}
                placeholder={t.tracker.placeholder}
                className="w-full rounded-full border border-[#181311]/15 bg-[#FAF7F1] py-3.5 pl-11 pr-4 text-sm font-medium uppercase tracking-wider text-[#181311] focus:border-[#C27238] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="rounded-full bg-[#181311] px-7 py-3.5 text-sm font-semibold text-[#FAF7F1] transition hover:bg-[#C27238] disabled:opacity-60"
            >
              {lookupLoading ? t.tracker.searching : t.tracker.button}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#4A3E38]">
            <span>{t.tracker.demoLabel}</span>
            <button
              type="button"
              onClick={() => void runLookup(BUSINESS_PROFILE.demoRef)}
              className="rounded-full border border-[#C27238]/40 bg-[#F3ECE0] px-3 py-1 font-mono font-semibold text-[#9E5927] transition hover:bg-[#C27238] hover:text-[#FAF7F1]"
            >
              {BUSINESS_PROFILE.demoRef}
            </button>
          </div>

          {lookupError && (
            <p className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900">
              {lookupError}
            </p>
          )}

          {lookupResult && (
            <div className="mt-6 rounded-2xl border border-[#181311]/10 bg-[#FAF7F1] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#181311]/10 pb-4">
                <div>
                  <p className="font-mono text-lg font-bold text-[#181311]">
                    {lookupResult.reference_code}
                  </p>
                  <p className="text-xs text-[#4A3E38]">
                    {lookupResult.record_kind === "order"
                      ? t.tracker.kindOrder
                      : t.tracker.kindTable}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${statusPillClasses(
                    lookupResult.status
                  )}`}
                >
                  {lookupResult.status &&
                  lookupResult.status in t.statuses
                    ? t.statuses[lookupResult.status]
                    : lookupResult.status ?? t.statuses.pending}
                </span>
              </div>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#4A3E38]">
                    {t.tracker.guestLabel}
                  </dt>
                  <dd className="font-semibold text-[#181311]">
                    {lookupResult.customer_name || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A3E38]">
                    {t.tracker.itemLabel}
                  </dt>
                  <dd className="font-semibold text-[#181311]">
                    {lookupResult.item_title || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A3E38]">
                    {t.tracker.scheduleLabel}
                  </dt>
                  <dd className="font-semibold text-[#181311]">
                    {lookupResult.scheduled_date || "—"}{" "}
                    {lookupResult.scheduled_time
                      ? `· ${lookupResult.scheduled_time}`
                      : ""}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#4A3E38]">
                    {t.tracker.totalLabel}
                  </dt>
                  <dd className="font-semibold text-[#C27238]">
                    {typeof lookupResult.total_xaf === "number"
                      ? formatXaf(lookupResult.total_xaf, lang)
                      : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </section>

      <div className="editorial-divider mx-auto max-w-5xl" />

      {/* Bonapriso Location & Private Events Inquiry Form */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C27238]">
              {t.contact.tag}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#181311]">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A3E38]">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-[#181311]/10 bg-white/80 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1F3B2C]/10 text-[#1F3B2C]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3E38]">
                    {t.contact.addressTitle}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#181311]">
                    {lang === "fr"
                      ? BUSINESS_PROFILE.addressFr
                      : BUSINESS_PROFILE.addressEn}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#181311]/10 bg-white/80 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C27238]/15 text-[#9E5927]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3E38]">
                    {t.contact.hoursTitle}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#181311]">
                    {lang === "fr"
                      ? BUSINESS_PROFILE.hoursFr
                      : BUSINESS_PROFILE.hoursEn}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#181311]/10 bg-white/80 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#181311]/10 text-[#181311]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3E38]">
                    {t.contact.phonesTitle}
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-sm font-semibold">
                    <a
                      href={BUSINESS_PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1F3B2C] hover:underline"
                    >
                      WhatsApp: {BUSINESS_PROFILE.whatsappDisplay}
                    </a>
                    <a
                      href={BUSINESS_PROFILE.altPhoneHref}
                      className="text-[#181311] hover:underline"
                    >
                      Tél: {BUSINESS_PROFILE.altPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#181311]/10 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-2 text-[#1F3B2C]">
                <Users className="h-5 w-5" />
                <h3 className="font-serif text-2xl font-semibold text-[#181311]">
                  {t.contact.formTitle}
                </h3>
              </div>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.contact.fullName} *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      minLength={2}
                      value={inqName}
                      onChange={(e) => setInqName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-[#FAF7F1] px-3.5 py-2.5 text-sm focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.contact.phone} *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      minLength={6}
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-[#FAF7F1] px-3.5 py-2.5 text-sm focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.contact.email}
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={inqEmail}
                      onChange={(e) => setInqEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-[#FAF7F1] px-3.5 py-2.5 text-sm focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                    >
                      {t.contact.subject} *
                    </label>
                    <input
                      id="inq-subject"
                      type="text"
                      required
                      minLength={2}
                      placeholder={t.contact.subjectPlaceholder}
                      value={inqSubject}
                      onChange={(e) => setInqSubject(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-[#FAF7F1] px-3.5 py-2.5 text-sm focus:border-[#C27238] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A3E38]"
                  >
                    {t.contact.message} *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    minLength={5}
                    placeholder={t.contact.messagePlaceholder}
                    value={inqMessage}
                    onChange={(e) => setInqMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#181311]/15 bg-[#FAF7F1] px-3.5 py-2.5 text-sm focus:border-[#C27238] focus:outline-none"
                  />
                </div>

                {inqError && (
                  <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {inqError}
                  </p>
                )}

                {inqSuccess && (
                  <p className="rounded-xl border border-[#1F3B2C]/30 bg-[#1F3B2C]/10 px-4 py-3 text-sm font-medium text-[#1F3B2C]">
                    {t.contact.success}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={inqSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#181311] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FAF7F1] transition hover:bg-[#C27238] disabled:opacity-60"
                >
                  {inqSubmitting ? t.contact.sending : t.contact.submit}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="border-t border-[#FAF7F1]/10 bg-[#181311] text-[#FAF7F1]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="font-serif text-2xl font-semibold tracking-wide">
                L&apos;ETHNIC RESTAURANT
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF7F1]/70">
                {t.footer.tagline}
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E7B183]">
                <Star className="h-3.5 w-3.5 fill-[#C27238] text-[#C27238]" />
                {BUSINESS_PROFILE.rating} ★ · {BUSINESS_PROFILE.shortAddress}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B183]">
                {t.footer.quickLinks}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F1]/75">
                <li>
                  <a href="#brunch" className="hover:text-[#FAF7F1]">
                    {t.nav.brunch}
                  </a>
                </li>
                <li>
                  <a href="#carte" className="hover:text-[#FAF7F1]">
                    {t.nav.menu}
                  </a>
                </li>
                <li>
                  <a href="#reserver" className="hover:text-[#FAF7F1]">
                    {t.nav.reserve}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-[#FAF7F1]">
                    {t.nav.track}
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-[#FAF7F1]">
                    {t.footer.adminLink}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7B183]">
                {t.footer.contact}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F1]/75">
                <li>{BUSINESS_PROFILE.shortAddress}</li>
                <li>{t.footer.hours}</li>
                <li>
                  <a
                    href={BUSINESS_PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E7B183] hover:underline"
                  >
                    WhatsApp: {BUSINESS_PROFILE.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_PROFILE.altPhoneHref}
                    className="hover:text-[#FAF7F1]"
                  >
                    Tél: {BUSINESS_PROFILE.altPhoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF7F1]/10 pt-6 text-xs text-[#FAF7F1]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} L&apos;Ethnic Restaurant Bonapriso.{" "}
              {t.footer.rights}
            </p>
            <p>Avenue de l&apos;Indépendance · Bonapriso, Douala</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={BUSINESS_PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp L'Ethnic Restaurant"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1F3B2C] px-4 py-3 text-xs font-semibold text-[#FAF7F1] shadow-xl ring-2 ring-[#FAF7F1]/30 transition hover:scale-105 hover:bg-[#C27238]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
