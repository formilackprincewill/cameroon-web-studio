"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  FlaskConical,
  Globe2,
  GraduationCap,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trees,
  Users,
  Wrench,
  X,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";
import {
  ACADEMIC_PILLARS,
  ACADEMIC_PROGRAMS,
  ACADEMY_INFO,
  PREFERRED_TIME_SLOTS,
  buildWhatsAppUrl,
  formatXaf,
} from "@/lib/academy";

interface SubmissionReceipt {
  reference_code: string;
  service_name: string;
  amount_xaf: number;
  preferred_date: string;
  preferred_time: string;
  status: string;
  parentName: string;
  studentName: string;
}

interface LookupRecord {
  id?: string;
  reference_code?: string;
  customer_name?: string;
  service_name?: string;
  preferred_date?: string;
  preferred_time?: string;
  amount_xaf?: number;
  status?: string;
  notes?: string | null;
  created_at?: string;
}

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  bilingual: <Globe2 className="h-5 w-5" />,
  curriculum: <BookOpen className="h-5 w-5" />,
  "computer-lab": <Cpu className="h-5 w-5" />,
  stem: <FlaskConical className="h-5 w-5" />,
  vocational: <Wrench className="h-5 w-5" />,
  playground: <Trees className="h-5 w-5" />,
};

function getTomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function getStatusBadgeClasses(status?: string): string {
  const s = (status ?? "pending").toLowerCase();
  if (s === "confirmed") {
    return "bg-[#1B5E4B]/12 text-[#1B5E4B] border-[#1B5E4B]/30";
  }
  if (s === "completed") {
    return "bg-[#102442]/10 text-[#102442] border-[#102442]/25";
  }
  if (s === "cancelled") {
    return "bg-red-50 text-red-700 border-red-200";
  }
  return "bg-[#C99535]/15 text-[#8A6114] border-[#C99535]/35";
}

export default function AcademyHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Admissions Form State
  const [selectedProgramId, setSelectedProgramId] = useState<string>(ACADEMIC_PROGRAMS[1].id);
  const [parentName, setParentName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentAge, setStudentAge] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState(getTomorrowIsoDate);
  const [preferredTime, setPreferredTime] = useState<string>(PREFERRED_TIME_SLOTS[1]);
  const [partySize, setPartySize] = useState("1");
  const [notes, setNotes] = useState("");
  const [submittingRecord, setSubmittingRecord] = useState(false);
  const [recordError, setRecordError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Live Application Tracker State
  const [trackerQuery, setTrackerQuery] = useState("");
  const [trackerLoading, setTrackerLoading] = useState(false);
  const [trackerError, setTrackerError] = useState<string | null>(null);
  const [trackerResult, setTrackerResult] = useState<LookupRecord | null>(null);

  // Parent Inquiry Form State
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqSubject, setInqSubject] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqSubmitting, setInqSubmitting] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const activeProgram =
    ACADEMIC_PROGRAMS.find((p) => p.id === selectedProgramId) ?? ACADEMIC_PROGRAMS[0];

  function handleSelectProgram(programId: string) {
    setSelectedProgramId(programId);
    setReceipt(null);
    setRecordError(null);
    const el = document.getElementById("apply");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  async function handleApplicationSubmit(e: React.FormEvent) {
    e.preventDefault();
    setRecordError(null);
    setSubmittingRecord(true);

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          program: selectedProgramId,
          parentName,
          studentName,
          studentAge,
          phone,
          email,
          preferredDate,
          preferredTime,
          partySize: Number(partySize) || 1,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setRecordError(data.error ?? "Unable to submit application. Please check your entries.");
        return;
      }

      setReceipt({
        reference_code: data.reference_code,
        service_name: data.service_name,
        amount_xaf: data.amount_xaf,
        preferred_date: data.preferred_date,
        preferred_time: data.preferred_time,
        status: data.status,
        parentName,
        studentName,
      });

      setParentName("");
      setStudentName("");
      setStudentAge("");
      setPhone("");
      setEmail("");
      setNotes("");
    } catch {
      setRecordError("Network error while submitting. Please try again.");
    } finally {
      setSubmittingRecord(false);
    }
  }

  async function runLookup(refCode: string) {
    const cleaned = refCode.trim().toUpperCase();
    if (!cleaned) {
      setTrackerError("Please enter a reference code such as RSA-2026-2601.");
      return;
    }
    setTrackerQuery(cleaned);
    setTrackerLoading(true);
    setTrackerError(null);
    setTrackerResult(null);

    try {
      const res = await fetch(`/api/records/lookup?ref=${encodeURIComponent(cleaned)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setTrackerError(data.error ?? "Application reference not found.");
        return;
      }
      setTrackerResult(data.record);
    } catch {
      setTrackerError("Network error while checking application status.");
    } finally {
      setTrackerLoading(false);
    }
  }

  async function handleTrackerSubmit(e: React.FormEvent) {
    e.preventDefault();
    await runLookup(trackerQuery);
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
          customerName: inqName,
          customerPhone: inqPhone,
          customerEmail: inqEmail,
          subject: inqSubject,
          message: inqMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setInqError(data.error ?? "Could not send inquiry. Please verify your details.");
        return;
      }

      setInqSuccess(
        data.message ?? "Thank you! Our Admissions Office in Kumba will respond shortly."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqSubject("");
      setInqMessage("");
    } catch {
      setInqError("Network error while sending inquiry.");
    } finally {
      setInqSubmitting(false);
    }
  }

  function handleCopyRef(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  }

  const receiptWhatsAppHref = receipt
    ? buildWhatsAppUrl(
        `Hello Rising Star Academy Admissions (Barombi-Kang, Kumba),\n\nI have submitted an online application.\n• Reference: ${receipt.reference_code}\n• Parent/Guardian: ${receipt.parentName}${
          receipt.studentName ? `\n• Student: ${receipt.studentName}` : ""
        }\n• Program: ${receipt.service_name}\n• Registration Fee: ${formatXaf(
          receipt.amount_xaf
        )}\n• Preferred Date: ${receipt.preferred_date} at ${receipt.preferred_time}\n\nPlease confirm our next admissions step.`
      )
    : ACADEMY_INFO.whatsappUrl;

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#102442]">
      {/* Top Institutional Utility Bar */}
      <div className="bg-[#102442] text-[#FAF9F5]/90 text-xs border-b border-[#C99535]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#C99535] shrink-0" />
            <span>{ACADEMY_INFO.locationFull}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={ACADEMY_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#C99535] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#C99535]" />
              <span>Admissions: {ACADEMY_INFO.whatsappNumber}</span>
            </a>
            <span className="hidden sm:inline text-[#FAF9F5]/30">|</span>
            <a
              href={ACADEMY_INFO.secondaryPhoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#C99535] transition-colors"
            >
              <span>Office: {ACADEMY_INFO.secondaryPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#102442]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group">
            <div className="h-11 w-11 rounded-xl bg-[#102442] flex items-center justify-center shadow-sm ring-1 ring-[#C99535]/40 group-hover:bg-[#1B5E4B] transition-colors">
              <GraduationCap className="h-6 w-6 text-[#C99535]" />
            </div>
            <div>
              <p className="font-editorial font-bold text-lg leading-tight text-[#102442]">
                Rising Star Academy
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B5E4B]">
                Bilingual Nursery · Primary · Vocational
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#102442]/80">
            <a href="#pillars" className="hover:text-[#1B5E4B] transition-colors">
              Academic Pillars
            </a>
            <a href="#programs" className="hover:text-[#1B5E4B] transition-colors">
              Programs & Fees
            </a>
            <a href="#apply" className="hover:text-[#1B5E4B] transition-colors">
              Admissions
            </a>
            <a href="#tracker" className="hover:text-[#1B5E4B] transition-colors">
              Track Application
            </a>
            <a href="#inquiries" className="hover:text-[#1B5E4B] transition-colors">
              Parent Desk
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#102442]/20 px-3.5 py-2 text-xs font-semibold text-[#102442] hover:border-[#102442] hover:bg-[#102442]/5 transition-colors"
            >
              <Lock className="h-3.5 w-3.5 text-[#C99535]" />
              Staff Admin
            </Link>
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-lg bg-[#102442] px-4 py-2.5 text-sm font-semibold text-[#FAF9F5] shadow-sm hover:bg-[#1B5E4B] transition-colors"
            >
              Apply Online
              <ArrowRight className="h-4 w-4 text-[#C99535]" />
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#102442]/15 p-2 text-[#102442] hover:bg-[#102442]/5"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#102442]/10 bg-[#FAF9F5] px-4 py-4 space-y-3 shadow-lg">
            <div className="flex flex-col space-y-2.5 text-sm font-medium">
              <a
                href="#pillars"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#102442] hover:text-[#1B5E4B]"
              >
                Academic Pillars
              </a>
              <a
                href="#programs"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#102442] hover:text-[#1B5E4B]"
              >
                Programs & Fees
              </a>
              <a
                href="#apply"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#102442] hover:text-[#1B5E4B]"
              >
                Online Admissions
              </a>
              <a
                href="#tracker"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#102442] hover:text-[#1B5E4B]"
              >
                Track Application
              </a>
              <a
                href="#inquiries"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[#102442] hover:text-[#1B5E4B]"
              >
                Parent Inquiries
              </a>
            </div>
            <div className="pt-3 border-t border-[#102442]/10 flex items-center gap-3">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#102442]/20 px-3 py-2.5 text-xs font-semibold text-[#102442]"
              >
                <Lock className="h-3.5 w-3.5 text-[#C99535]" />
                Staff Admin
              </Link>
              <a
                href="#apply"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#102442] px-3 py-2.5 text-xs font-semibold text-[#FAF9F5]"
              >
                Apply Now
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#102442] text-[#FAF9F5]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-academy.jpg"
            alt="Rising Star Academy students and bilingual learning campus in Kumba"
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102442] via-[#102442]/88 to-[#102442]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102442] via-transparent to-[#102442]/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C99535]/45 bg-[#102442]/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#DFB054] backdrop-blur-sm mb-6">
              <Sparkles className="h-3.5 w-3.5 text-[#C99535] shrink-0" />
              <span>
                Barombi-Kang, Buea Road, Kumba · Cameroonian &amp; American Curricula · Bilingual
                Nursery, Primary &amp; Vocational
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] text-[#FAF9F5]">
              Bilingual Excellence &amp; Practical Readiness for Tomorrow&apos;s Leaders.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#FAF9F5]/85 leading-relaxed max-w-2xl">
              At <strong className="text-white font-semibold">Rising Star Academy</strong>, we blend
              the rigor of the <strong className="text-white font-semibold">Cameroonian</strong>{" "}
              and <strong className="text-white font-semibold">American</strong> educational
              curricula—equipping Nursery, Primary, and Vocational learners with English &amp;
              French fluency, computer lab mastery, strong STEM sciences, and a safe campus
              playground.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C99535] px-6 py-3.5 text-sm font-bold text-[#102442] shadow-lg shadow-[#C99535]/20 hover:bg-[#DFB054] transition-all"
              >
                Start Online Admission
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#programs"
                className="inline-flex items-center gap-2 rounded-xl border border-[#FAF9F5]/30 bg-[#FAF9F5]/10 px-6 py-3.5 text-sm font-semibold text-[#FAF9F5] backdrop-blur-sm hover:bg-[#FAF9F5]/20 transition-all"
              >
                View Programs &amp; Fees
              </a>
              <a
                href={ACADEMY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1B5E4B] bg-[#1B5E4B] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#247860] transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Admissions
              </a>
            </div>
          </div>

          {/* Institutional Highlights Bar */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-[#FAF9F5]/15 pt-8">
            <div className="rounded-xl bg-[#FAF9F5]/5 border border-[#FAF9F5]/10 p-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-wider text-[#DFB054] font-semibold">
                Curriculum
              </p>
              <p className="mt-1 font-editorial text-lg font-bold text-white">
                Cameroonian &amp; American
              </p>
              <p className="mt-0.5 text-xs text-[#FAF9F5]/70">Dual international standards</p>
            </div>
            <div className="rounded-xl bg-[#FAF9F5]/5 border border-[#FAF9F5]/10 p-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-wider text-[#DFB054] font-semibold">
                Language Track
              </p>
              <p className="mt-1 font-editorial text-lg font-bold text-white">
                Bilingual EN / FR
              </p>
              <p className="mt-0.5 text-xs text-[#FAF9F5]/70">Daily immersive fluency</p>
            </div>
            <div className="rounded-xl bg-[#FAF9F5]/5 border border-[#FAF9F5]/10 p-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-wider text-[#DFB054] font-semibold">
                Future Skills
              </p>
              <p className="mt-1 font-editorial text-lg font-bold text-white">
                Digital &amp; Vocational
              </p>
              <p className="mt-0.5 text-xs text-[#FAF9F5]/70">Computer lab, math &amp; sciences</p>
            </div>
            <div className="rounded-xl bg-[#FAF9F5]/5 border border-[#FAF9F5]/10 p-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-wider text-[#DFB054] font-semibold">
                Campus Life
              </p>
              <p className="mt-1 font-editorial text-lg font-bold text-white">
                Barombi-Kang, Kumba
              </p>
              <p className="mt-0.5 text-xs text-[#FAF9F5]/70">Safe enclosed playground</p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Pillars Strip */}
      <section id="pillars" className="py-20 bg-[#FAF9F5] border-b border-[#102442]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B5E4B]">
              Six Foundations of Excellence
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#102442]">
              Our Academic Pillars
            </h2>
            <p className="mt-3 text-[#102442]/75 text-base leading-relaxed">
              Every child at Rising Star Academy benefits from a balanced, modern education built
              for academic distinction and practical confidence.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACADEMIC_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="group rounded-2xl bg-white border border-[#102442]/10 p-6 shadow-sm hover:shadow-md hover:border-[#C99535]/50 transition-all"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B5E4B]/10 text-[#1B5E4B] group-hover:bg-[#102442] group-hover:text-[#C99535] transition-colors">
                  {PILLAR_ICONS[pillar.id] ?? <Award className="h-5 w-5" />}
                </div>
                <h3 className="mt-4 font-editorial text-lg font-bold text-[#102442]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#102442]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Showcase */}
      <section id="programs" className="py-20 bg-[#F1EFE6]/70 border-b border-[#102442]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B5E4B]">
                Academic Tracks &amp; Transparent Registration
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#102442]">
                Programs Designed for Every Stage of Growth
              </h2>
              <p className="mt-4 text-[#102442]/75 leading-relaxed">
                From joyful early childhood bilingual discovery to our Cameroonian-American Primary
                curriculum and hands-on Vocational &amp; Digital Computer Skills track, our faculty
                in Barombi-Kang guides each student with care and structure.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#102442]/10 px-3.5 py-1.5 text-xs font-semibold text-[#102442]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1B5E4B]" />
                  Verified Registration Fees (XAF)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#102442]/10 px-3.5 py-1.5 text-xs font-semibold text-[#102442]">
                  <Compass className="h-3.5 w-3.5 text-[#C99535]" />
                  Free Campus Tour Available
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#102442]/15 bg-[#102442]">
                <img
                  src="/images/learning-campus.jpg"
                  alt="Rising Star Academy bilingual classroom, digital lab, and campus learning environment"
                  className="w-full h-72 sm:h-80 object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#102442] via-[#102442]/80 to-transparent p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#DFB054]">
                    Kumba Learning Campus
                  </p>
                  <p className="text-sm text-[#FAF9F5] font-medium mt-0.5">
                    Bilingual classrooms, dedicated Computer &amp; STEM Lab, and supervised
                    recreation grounds along Buea Road, Barombi-Kang.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Program Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACADEMIC_PROGRAMS.map((program) => {
              const isSelected = selectedProgramId === program.id;
              return (
                <div
                  key={program.id}
                  className={`rounded-2xl bg-white p-6 sm:p-7 border transition-all flex flex-col justify-between ${
                    isSelected
                      ? "border-[#1B5E4B] ring-2 ring-[#1B5E4B]/15 shadow-md"
                      : "border-[#102442]/10 shadow-sm hover:border-[#C99535]/60 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#102442]/8 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#102442]">
                        {program.category} · {program.ageRange}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                          program.feeXaf === 0
                            ? "bg-[#1B5E4B]/12 text-[#1B5E4B]"
                            : "bg-[#C99535]/15 text-[#8A6114]"
                        }`}
                      >
                        {program.feeLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial text-xl font-bold text-[#102442] leading-snug">
                      {program.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#102442]/75 leading-relaxed">
                      {program.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {program.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#102442]/85">
                          <CheckCircle2 className="h-4 w-4 text-[#1B5E4B] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#102442]/10 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#102442]/55 font-semibold">
                        Official Registration Fee
                      </p>
                      <p className="font-editorial text-lg font-bold text-[#102442]">
                        {formatXaf(program.feeXaf)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectProgram(program.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#102442] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF9F5] hover:bg-[#1B5E4B] transition-colors cursor-pointer"
                    >
                      {program.feeXaf === 0 ? "Book Free Tour" : "Select & Apply"}
                      <ArrowRight className="h-4 w-4 text-[#C99535]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Student Admissions & Campus Tour Portal */}
      <section id="apply" className="py-20 bg-[#FAF9F5] border-b border-[#102442]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Admissions Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B5E4B]">
                  Online Admissions &amp; Campus Tour Portal
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#102442]">
                  Enroll Your Child or Schedule a Visit
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#102442]/75 leading-relaxed">
                  Complete the official admissions form to receive an instant{" "}
                  <strong className="text-[#102442]">RSA-2026-XXXX</strong> application reference
                  code and confirm directly with our Kumba Admissions Office via WhatsApp.
                </p>
              </div>

              <div className="rounded-2xl bg-[#102442] text-[#FAF9F5] p-6 space-y-4 shadow-lg">
                <div className="flex items-center justify-between border-b border-[#FAF9F5]/15 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#DFB054]">
                    Selected Track
                  </span>
                  <span className="rounded-full bg-[#C99535]/20 border border-[#C99535]/40 px-2.5 py-0.5 text-xs font-bold text-[#DFB054]">
                    {activeProgram.category}
                  </span>
                </div>
                <p className="font-editorial text-lg font-bold leading-snug">
                  {activeProgram.title}
                </p>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-xs text-[#FAF9F5]/70">Server-Verified Registration Fee</span>
                  <span className="font-editorial text-2xl font-bold text-[#DFB054]">
                    {formatXaf(activeProgram.feeXaf)}
                  </span>
                </div>
                <p className="text-xs text-[#FAF9F5]/70 leading-relaxed">
                  Registration fees are payable at the campus bursar office in Barombi-Kang upon
                  placement confirmation. No online card payment required today.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#102442]/10 p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1B5E4B]">
                  Need Immediate Guidance?
                </p>
                <div className="flex flex-col gap-2 text-sm">
                  <a
                    href={ACADEMY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#102442] hover:text-[#1B5E4B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#1B5E4B]" />
                    WhatsApp Admissions: {ACADEMY_INFO.whatsappNumber}
                  </a>
                  <a
                    href={ACADEMY_INFO.secondaryPhoneHref}
                    className="inline-flex items-center gap-2 font-medium text-[#102442]/80 hover:text-[#1B5E4B]"
                  >
                    <Phone className="h-4 w-4 text-[#C99535]" />
                    Secondary Line: {ACADEMY_INFO.secondaryPhone}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Admissions Form or Confirmation Receipt */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#102442]/12 shadow-sm p-6 sm:p-8">
                {receipt ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-[#1B5E4B]/12 text-[#1B5E4B] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#1B5E4B]">
                          Application Recorded Successfully
                        </p>
                        <h3 className="font-editorial text-2xl font-bold text-[#102442] mt-1">
                          Thank You, {receipt.parentName}
                        </h3>
                        <p className="text-sm text-[#102442]/75 mt-1">
                          Your application is now logged in our Kumba Admissions Portal. Save your
                          reference code below to track status at any time.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#FAF9F5] border border-[#C99535]/40 p-5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#102442]/60">
                          Official Reference Code
                        </p>
                        <p className="font-mono text-2xl font-bold text-[#102442] tracking-wider mt-0.5">
                          {receipt.reference_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyRef(receipt.reference_code)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#102442]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#102442] hover:bg-[#102442]/5 cursor-pointer"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1B5E4B]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Ref
                          </>
                        )}
                      </button>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="rounded-xl bg-[#FAF9F5] p-3.5 border border-[#102442]/8">
                        <dt className="text-xs text-[#102442]/60">Program Selected</dt>
                        <dd className="font-semibold text-[#102442] mt-0.5">
                          {receipt.service_name}
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#FAF9F5] p-3.5 border border-[#102442]/8">
                        <dt className="text-xs text-[#102442]/60">Registration Fee</dt>
                        <dd className="font-semibold text-[#1B5E4B] mt-0.5">
                          {formatXaf(receipt.amount_xaf)}
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#FAF9F5] p-3.5 border border-[#102442]/8">
                        <dt className="text-xs text-[#102442]/60">Preferred Date &amp; Time</dt>
                        <dd className="font-semibold text-[#102442] mt-0.5">
                          {receipt.preferred_date} · {receipt.preferred_time}
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#FAF9F5] p-3.5 border border-[#102442]/8">
                        <dt className="text-xs text-[#102442]/60">Current Status</dt>
                        <dd className="mt-1">
                          <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold uppercase bg-[#C99535]/15 text-[#8A6114] border-[#C99535]/35">
                            {receipt.status}
                          </span>
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={receiptWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#1B5E4B] px-5 py-3 text-sm font-bold text-white hover:bg-[#247860] transition-colors shadow-sm"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Confirm on WhatsApp (+237 6 77 75 91 49)
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          const code = receipt.reference_code;
                          runLookup(code);
                          const el = document.getElementById("tracker");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#102442]/20 px-4 py-3 text-sm font-semibold text-[#102442] hover:bg-[#102442]/5 cursor-pointer"
                      >
                        <Search className="h-4 w-4" />
                        Track Status
                      </button>
                      <button
                        type="button"
                        onClick={() => setReceipt(null)}
                        className="text-sm font-semibold text-[#102442]/65 hover:text-[#102442] ml-auto cursor-pointer"
                      >
                        Submit Another Application
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleApplicationSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="program-select"
                        className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                      >
                        Academic Program or Campus Tour *
                      </label>
                      <select
                        id="program-select"
                        value={selectedProgramId}
                        onChange={(e) => setSelectedProgramId(e.target.value)}
                        className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm font-medium text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                      >
                        {ACADEMIC_PROGRAMS.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title} — {p.feeLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="parent-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                        >
                          Parent / Guardian Full Name *
                        </label>
                        <input
                          id="parent-name"
                          type="text"
                          required
                          placeholder="e.g., Mrs. Grace Ashu"
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] placeholder:text-[#102442]/40 focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="parent-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                        >
                          WhatsApp / Phone Number *
                        </label>
                        <input
                          id="parent-phone"
                          type="tel"
                          required
                          placeholder="+237 6XX XXX XXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] placeholder:text-[#102442]/40 focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="student-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                        >
                          Prospective Student Name
                        </label>
                        <input
                          id="student-name"
                          type="text"
                          placeholder="e.g., Emmanuel Ashu"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] placeholder:text-[#102442]/40 focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="student-age"
                          className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                        >
                          Student Age / Target Class
                        </label>
                        <input
                          id="student-age"
                          type="text"
                          placeholder="e.g., Age 7 · Class 2 Bilingual"
                          value={studentAge}
                          onChange={(e) => setStudentAge(e.target.value)}
                          className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] placeholder:text-[#102442]/40 focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="preferred-date"
                          className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                        >
                          Preferred Date *
                        </label>
                        <input
                          id="preferred-date"
                          type="date"
                          required
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-3.5 py-3 text-sm text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="preferred-time"
                          className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                        >
                          Preferred Time
                        </label>
                        <select
                          id="preferred-time"
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-3.5 py-3 text-sm text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                        >
                          {PREFERRED_TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="party-size"
                          className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                        >
                          Students / Visitors
                        </label>
                        <select
                          id="party-size"
                          value={partySize}
                          onChange={(e) => setPartySize(e.target.value)}
                          className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-3.5 py-3 text-sm text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={String(n)}>
                              {n} {n === 1 ? "Student / Guest" : "Students / Guests"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="parent-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="parent-email"
                        type="email"
                        placeholder="parent@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] placeholder:text-[#102442]/40 focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="admission-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                      >
                        Additional Notes (Previous School, Language Background, Questions)
                      </label>
                      <textarea
                        id="admission-notes"
                        rows={3}
                        placeholder="Share any helpful academic context or preferred language focus (English / French)..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] placeholder:text-[#102442]/40 focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                      />
                    </div>

                    {recordError && (
                      <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                        {recordError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submittingRecord}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#102442] px-6 py-3.5 text-sm font-bold text-[#FAF9F5] shadow-sm hover:bg-[#1B5E4B] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submittingRecord ? (
                        "Submitting Application..."
                      ) : (
                        <>
                          Submit Application ({formatXaf(activeProgram.feeXaf)})
                          <ArrowRight className="h-4 w-4 text-[#C99535]" />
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

      {/* Live Application Tracker */}
      <section id="tracker" className="py-20 bg-[#102442] text-[#FAF9F5]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DFB054]">
              Real-Time Admissions Verification
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-white">
              Live Application Tracker
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#FAF9F5]/75 max-w-xl mx-auto">
              Enter your Rising Star Academy reference code to check your admission review status,
              scheduled campus visit, and registration details.
            </p>
          </div>

          <form
            onSubmit={handleTrackerSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
          >
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-[#102442]/50 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={trackerQuery}
                onChange={(e) => setTrackerQuery(e.target.value)}
                placeholder="Enter Reference Code (e.g., RSA-2026-2601)"
                className="w-full rounded-xl bg-[#FAF9F5] pl-11 pr-4 py-3.5 text-sm font-mono font-semibold text-[#102442] placeholder:font-sans placeholder:font-normal placeholder:text-[#102442]/45 focus:outline-none focus:ring-2 focus:ring-[#C99535]"
              />
            </div>
            <button
              type="submit"
              disabled={trackerLoading}
              className="rounded-xl bg-[#C99535] px-6 py-3.5 text-sm font-bold text-[#102442] hover:bg-[#DFB054] disabled:opacity-60 transition-colors cursor-pointer shrink-0"
            >
              {trackerLoading ? "Checking..." : "Track Status"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#FAF9F5]/75">
            <span>Quick demo lookup:</span>
            <button
              type="button"
              onClick={() => runLookup(ACADEMY_INFO.demoTrackingRef)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C99535]/50 bg-[#C99535]/15 px-3 py-1 font-mono font-semibold text-[#DFB054] hover:bg-[#C99535]/25 transition-colors cursor-pointer"
            >
              {ACADEMY_INFO.demoTrackingRef}
            </button>
          </div>

          {trackerError && (
            <div className="mt-6 max-w-2xl mx-auto rounded-xl bg-red-500/15 border border-red-400/30 px-4 py-3 text-sm text-red-200 text-center">
              {trackerError}
            </div>
          )}

          {trackerResult && (
            <div className="mt-8 max-w-2xl mx-auto rounded-2xl bg-[#FAF9F5] text-[#102442] p-6 shadow-xl border border-[#C99535]/30">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#102442]/10 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#102442]/55">
                    Application Reference
                  </p>
                  <p className="font-mono text-xl font-bold text-[#102442]">
                    {trackerResult.reference_code ?? trackerQuery}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${getStatusBadgeClasses(
                    trackerResult.status
                  )}`}
                >
                  {trackerResult.status ?? "pending"}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-[#102442]/60">Parent / Applicant</dt>
                  <dd className="font-semibold text-[#102442] mt-0.5">
                    {trackerResult.customer_name ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#102442]/60">Academic Track</dt>
                  <dd className="font-semibold text-[#102442] mt-0.5">
                    {trackerResult.service_name ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#102442]/60">Preferred Date &amp; Time</dt>
                  <dd className="font-semibold text-[#102442] mt-0.5 inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#1B5E4B]" />
                    {trackerResult.preferred_date ?? "—"}
                    {trackerResult.preferred_time ? ` · ${trackerResult.preferred_time}` : ""}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#102442]/60">Registration Fee</dt>
                  <dd className="font-semibold text-[#1B5E4B] mt-0.5">
                    {typeof trackerResult.amount_xaf === "number"
                      ? formatXaf(trackerResult.amount_xaf)
                      : "—"}
                  </dd>
                </div>
              </dl>

              {trackerResult.notes && (
                <div className="mt-4 rounded-xl bg-white border border-[#102442]/10 p-3.5 text-xs text-[#102442]/80">
                  <span className="font-bold text-[#102442]">Notes: </span>
                  {trackerResult.notes}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Parent Inquiry Form */}
      <section id="inquiries" className="py-20 bg-[#FAF9F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B5E4B]">
                  Parent &amp; Guardian Desk
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#102442]">
                  Have Questions About Curriculum or Tuition?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#102442]/75 leading-relaxed">
                  Send a direct message to our Admissions Office in Barombi-Kang, Kumba. We gladly
                  assist families with transfer placements, bilingual tracks, and vocational
                  readiness details.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5 rounded-2xl bg-white border border-[#102442]/10 p-4">
                  <MapPin className="h-5 w-5 text-[#C99535] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#102442]">Campus Address</p>
                    <p className="text-[#102442]/75 mt-0.5">{ACADEMY_INFO.locationFull}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-2xl bg-white border border-[#102442]/10 p-4">
                  <Phone className="h-5 w-5 text-[#1B5E4B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#102442]">Direct Admissions Contacts</p>
                    <p className="text-[#102442]/75 mt-0.5">
                      WhatsApp &amp; Admissions: {ACADEMY_INFO.whatsappNumber}
                    </p>
                    <p className="text-[#102442]/75">
                      Secondary Office Line: {ACADEMY_INFO.secondaryPhone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-2xl bg-white border border-[#102442]/10 p-4">
                  <Clock className="h-5 w-5 text-[#102442] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#102442]">Office Hours</p>
                    <p className="text-[#102442]/75 mt-0.5">{ACADEMY_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#102442]/12 shadow-sm p-6 sm:p-8">
                <h3 className="font-editorial text-xl font-bold text-[#102442]">
                  Send a Parent Inquiry
                </h3>
                <p className="text-sm text-[#102442]/65 mt-1">
                  Your message goes straight into our Admissions Inbox for prompt follow-up.
                </p>

                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        placeholder="Parent or Guardian Name"
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XXX XXX"
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        placeholder="you@example.com"
                        value={inqEmail}
                        onChange={(e) => setInqEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-subject"
                        className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                      >
                        Subject *
                      </label>
                      <input
                        id="inq-subject"
                        type="text"
                        required
                        placeholder="e.g., Primary Tuition & Bus Route"
                        value={inqSubject}
                        onChange={(e) => setInqSubject(e.target.value)}
                        className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      placeholder="How can our Admissions Office assist your family?"
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      className="w-full rounded-xl border border-[#102442]/20 bg-[#FAF9F5] px-4 py-3 text-sm text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                    />
                  </div>

                  {inqError && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                      {inqError}
                    </div>
                  )}

                  {inqSuccess && (
                    <div className="rounded-xl bg-[#1B5E4B]/10 border border-[#1B5E4B]/30 px-4 py-3 text-sm font-medium text-[#1B5E4B] flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{inqSuccess}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={inqSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B5E4B] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#247860] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {inqSubmitting ? "Sending Inquiry..." : "Send Message to Admissions"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#102442] text-[#FAF9F5] border-t border-[#C99535]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#FAF9F5]/10 border border-[#C99535]/40 flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-[#C99535]" />
                </div>
                <div>
                  <p className="font-editorial font-bold text-lg text-white">
                    {ACADEMY_INFO.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-[#DFB054] font-semibold">
                    {ACADEMY_INFO.subtitle}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#FAF9F5]/75 leading-relaxed">
                {ACADEMY_INFO.tagline}
              </p>
            </div>

            <div>
              <h4 className="font-editorial font-bold text-sm uppercase tracking-wider text-[#DFB054]">
                Campus &amp; Admissions
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F5]/80">
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-[#C99535] shrink-0 mt-0.5" />
                  <span>{ACADEMY_INFO.locationFull}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[#C99535] shrink-0" />
                  <a
                    href={ACADEMY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#DFB054]"
                  >
                    WhatsApp: {ACADEMY_INFO.whatsappNumber}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#C99535] shrink-0" />
                  <a href={ACADEMY_INFO.secondaryPhoneHref} className="hover:text-[#DFB054]">
                    Secondary: {ACADEMY_INFO.secondaryPhone}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-editorial font-bold text-sm uppercase tracking-wider text-[#DFB054]">
                Quick Navigation
              </h4>
              <ul className="mt-4 space-y-2 text-sm text-[#FAF9F5]/80">
                <li>
                  <a href="#pillars" className="hover:text-[#DFB054] transition-colors">
                    Academic Pillars
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-[#DFB054] transition-colors">
                    Programs &amp; Registration Fees
                  </a>
                </li>
                <li>
                  <a href="#apply" className="hover:text-[#DFB054] transition-colors">
                    Online Admissions Portal
                  </a>
                </li>
                <li>
                  <a href="#tracker" className="hover:text-[#DFB054] transition-colors">
                    Track Application Status
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-[#DFB054] hover:underline font-semibold"
                  >
                    <Users className="h-3.5 w-3.5" />
                    Staff Admissions Portal (/admin)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#FAF9F5]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FAF9F5]/60">
            <p>
              © {new Date().getFullYear()} {ACADEMY_INFO.name} — {ACADEMY_INFO.locationShort}. All
              rights reserved.
            </p>
            <p>Cameroonian &amp; American Blended Bilingual Education</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={buildWhatsAppUrl(
          "Hello Rising Star Academy Admissions (Barombi-Kang, Kumba), I would like information about enrolling my child."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Rising Star Academy Admissions on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1B5E4B] px-5 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#102442]/30 ring-2 ring-[#FAF9F5] hover:bg-[#247860] hover:scale-[1.02] transition-all"
      >
        <MessageCircle className="h-5 w-5 text-[#DFB054]" />
        <span className="hidden sm:inline">WhatsApp Admissions</span>
      </a>
    </div>
  );
}
