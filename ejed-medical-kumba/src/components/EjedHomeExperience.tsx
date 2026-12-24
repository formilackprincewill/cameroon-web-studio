"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Award,
  Baby,
  Briefcase,
  Building2,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Hospital,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Phone,
  Scissors,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import {
  CLINIC_DEPARTMENTS,
  EHIMBS_PROGRAMS,
  EJED_INSTITUTION,
  type ClinicDepartment,
  type EhimbsProgram,
  type SubmissionKind,
  buildWhatsAppUrl,
  formatXaf,
} from "@/lib/ejed-data";
import { EjedCrest } from "./EjedCrest";
import { OnlinePortalSection } from "./OnlinePortalSection";
import { StatusTrackerSection } from "./StatusTrackerSection";
import { ContactInquirySection } from "./ContactInquirySection";

const NAV_LINKS = [
  { href: "#clinic", label: "Ejed Clinic" },
  { href: "#ehimbs", label: "EHIMBS HND Programs" },
  { href: "#portal", label: "Book / Apply" },
  { href: "#track", label: "Track Status" },
  { href: "#heritage", label: "Heritage" },
  { href: "#contact", label: "Contact" },
];

function DepartmentIcon({ iconKey }: { iconKey: ClinicDepartment["iconKey"] }) {
  const cls = "h-5 w-5";
  switch (iconKey) {
    case "baby":
      return <Baby className={cls} />;
    case "flask":
      return <FlaskConical className={cls} />;
    case "scissors":
      return <Scissors className={cls} />;
    case "activity":
      return <Activity className={cls} />;
    case "stethoscope":
    default:
      return <Stethoscope className={cls} />;
  }
}

function ProgramIcon({ iconKey }: { iconKey: EhimbsProgram["iconKey"] }) {
  const cls = "h-5 w-5";
  switch (iconKey) {
    case "baby":
      return <Baby className={cls} />;
    case "microscope":
      return <Microscope className={cls} />;
    case "activity":
      return <Activity className={cls} />;
    case "briefcase":
      return <Briefcase className={cls} />;
    case "building":
      return <Building2 className={cls} />;
    case "heartPulse":
    default:
      return <HeartPulse className={cls} />;
  }
}

export function EjedHomeExperience() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalTab, setPortalTab] = useState<SubmissionKind>("appointment");
  const [selectedDepartment, setSelectedDepartment] = useState<string>(
    CLINIC_DEPARTMENTS[0].name
  );
  const [selectedProgram, setSelectedProgram] = useState<string>(
    EHIMBS_PROGRAMS[0].name
  );
  const [facultyFilter, setFacultyFilter] = useState<
    "All" | "Biomedical Sciences" | "Management Sciences"
  >("All");
  const [trackedCode, setTrackedCode] = useState<string | null>(null);

  function scrollToElement(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleBookDepartment(deptName: string) {
    setPortalTab("appointment");
    setSelectedDepartment(deptName);
    scrollToElement("portal");
  }

  function handleApplyProgram(programName: string) {
    setPortalTab("admission");
    setSelectedProgram(programName);
    scrollToElement("portal");
  }

  function handleOpenPortal(tab: SubmissionKind) {
    setPortalTab(tab);
    scrollToElement("portal");
  }

  function handleTrackFromReceipt(code: string) {
    setTrackedCode(code);
    scrollToElement("track");
  }

  const filteredPrograms =
    facultyFilter === "All"
      ? EHIMBS_PROGRAMS
      : EHIMBS_PROGRAMS.filter((p) => p.faculty === facultyFilter);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0D2440]">
      {/* Top Institutional Utility Bar */}
      <div className="hidden border-b border-white/10 bg-[#08172B] text-xs text-slate-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#B98B3E]" />
              <span>Buea Road (Adjacent to FOKOU), P.O. Box 343, Kumba</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#4FD1C5]" />
              <span>Landline: +237 2 22 23 04 68</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${EJED_INSTITUTION.primaryEmail}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#4FD1C5]" />
              <span>{EJED_INSTITUTION.primaryEmail}</span>
            </a>
            <span className="text-slate-600">|</span>
            <span className="font-semibold text-[#F3D79B]">
              MINESUP Authorized · Est. 1976
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Institutional Header */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-3 focus:outline-none"
            aria-label="Ejed Medical Foundation Home"
          >
            <EjedCrest className="h-11 w-11 shrink-0" />
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-editorial text-base font-bold tracking-tight text-[#0D2440] sm:text-lg">
                  Ejed Medical Foundation
                </span>
                <span className="hidden rounded-full border border-[#B98B3E]/40 bg-[#FAF4E8] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8A6324] sm:inline-block">
                  Est. 1976
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500">
                Ejed Clinic &amp; EHIMBS · Kumba, Cameroon
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-600 transition-colors hover:text-[#0E7C7B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href={buildWhatsAppUrl(
                "Hello Ejed Medical Foundation Kumba, I would like to make an inquiry."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E7C7B] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0A6261]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Desk</span>
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0D2440] transition hover:border-[#0D2440] hover:bg-white"
            >
              <Lock className="h-3.5 w-3.5 text-[#B98B3E]" />
              <span>Staff Portal</span>
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] p-2 text-[#0D2440] xl:hidden"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 shadow-lg xl:hidden">
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0D2440] hover:bg-[#F8FAFC] hover:text-[#0E7C7B]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E2E8F0] pt-4">
              <a
                href={buildWhatsAppUrl(
                  "Hello Ejed Medical Foundation Kumba, I would like assistance."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0E7C7B] px-3 py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-xs font-semibold text-[#0D2440]"
              >
                <Lock className="h-4 w-4 text-[#B98B3E]" />
                <span>Staff Portal</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* 1. Full-Bleed Reassuring Hero */}
        <section className="relative overflow-hidden bg-[#0D2440]">
          <div className="absolute inset-0">
            <img
              src="/images/hero-campus.jpg"
              alt="Ejed Medical Foundation clinical atrium and sunlit tropical campus courtyard in Kumba, Cameroon"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#08172B]/95 via-[#0D2440]/82 to-[#0D2440]/38" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08172B]/85 via-transparent to-[#08172B]/35" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <div className="grid items-end gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#B98B3E]/45 bg-[#08172B]/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#F3D79B] backdrop-blur-sm">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#4FD1C5]" />
                  <span>Est. 1976 · MINESUP Authorized · Buea Road, Kumba</span>
                </div>

                <h1 className="mt-6 text-3xl font-bold leading-[1.16] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                  Trusted Clinical Care.{" "}
                  <span className="text-[#F3D79B]">MINESUP-Accredited</span>{" "}
                  Biomedical &amp; Management Education.
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  For nearly five decades,{" "}
                  <strong className="font-semibold text-white">
                    Ejed Medical Foundation
                  </strong>{" "}
                  has united compassionate hospital care at{" "}
                  <strong className="font-semibold text-white">Ejed Clinic</strong> with
                  practice-driven Higher National Diploma training at{" "}
                  <strong className="font-semibold text-white">EHIMBS</strong> — right on
                  Buea Road, adjacent to FOKOU in Kumba.
                </p>

                <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => handleOpenPortal("appointment")}
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0E7C7B] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#08172B]/30 transition hover:bg-[#0A6261]"
                  >
                    <Stethoscope className="h-4 w-4" />
                    <span>Book Clinic Appointment</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenPortal("admission")}
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#F3D79B]/55 bg-[#08172B]/70 px-6 py-4 text-sm font-semibold text-[#F3D79B] backdrop-blur-sm transition hover:border-[#F3D79B] hover:bg-[#B98B3E] hover:text-[#08172B]"
                  >
                    <GraduationCap className="h-4 w-4" />
                    <span>Apply for HND Admission</span>
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#4FD1C5]" />
                    Consultations from 5,000 XAF
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#4FD1C5]" />
                    6 MINESUP HND Programs
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#4FD1C5]" />
                    Instant Online Reference Code
                  </span>
                </div>
              </div>

              {/* Hero Institutional Dual-Pillar Card */}
              <div className="lg:col-span-4">
                <div className="rounded-2xl border border-white/15 bg-[#08172B]/80 p-6 text-white shadow-2xl backdrop-blur-md">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3D79B]">
                    Two Pillars · One Kumba Campus
                  </p>
                  <div className="mt-4 space-y-4">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">Ejed Clinic</span>
                        <span className="rounded-full bg-[#0E7C7B]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#6EE7DF]">
                          Healthcare
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        Outpatient care, antenatal &amp; midwifery, on-site diagnostic
                        lab, operating theater &amp; physiotherapy.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">EHIMBS</span>
                        <span className="rounded-full bg-[#B98B3E]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#F3D79B]">
                          MINESUP HND
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        Biomedical Sciences &amp; Management HND programs with direct
                        supervised clinical rotations inside Ejed Clinic.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <span className="text-slate-300">WhatsApp Desk</span>
                    <a
                      href={EJED_INSTITUTION.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#4FD1C5] hover:underline"
                    >
                      {EJED_INSTITUTION.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Dual-Pillar Institutional Trust Strip */}
        <section
          aria-label="Institutional Trust Pillars"
          className="border-b border-[#E2E8F0] bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  icon: Award,
                  title: "Nearly 50 Years Serving Kumba",
                  subtitle: "Founded ~1976 by Late Dr. S.N. Nzume",
                  accent: "text-[#B98B3E]",
                },
                {
                  icon: Hospital,
                  title: "Diagnostic Lab & Theater",
                  subtitle: "On-site clinical lab & operating suite",
                  accent: "text-[#0E7C7B]",
                },
                {
                  icon: GraduationCap,
                  title: "MINESUP-Accredited HND",
                  subtitle: "Authorized national higher diplomas",
                  accent: "text-[#0D2440]",
                },
                {
                  icon: HeartPulse,
                  title: "Hands-On Clinical Training",
                  subtitle: "Live hospital rotations inside Ejed Clinic",
                  accent: "text-[#0E7C7B]",
                },
                {
                  icon: MapPin,
                  title: "Adjacent to FOKOU",
                  subtitle: "Central Buea Road campus, Kumba",
                  accent: "text-[#B98B3E]",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 lg:border-r lg:border-[#E2E8F0] lg:pr-4 lg:last:border-r-0 lg:last:pr-0"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] ring-1 ring-[#E2E8F0]">
                      <Icon className={`h-4.5 w-4.5 ${item.accent}`} />
                    </span>
                    <div>
                      <p className="text-xs font-bold leading-snug text-[#0D2440]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Pillar 1 — Ejed Clinic Departments Showcase */}
        <section id="clinic" className="scroll-mt-24 bg-[#F8FAFC] py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0E7C7B]/25 bg-[#E6F4F4] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A6261]">
                  <Stethoscope className="h-3.5 w-3.5" />
                  Pillar I · Ejed Clinic Healthcare
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0D2440] sm:text-4xl">
                  Comprehensive Clinical Departments &amp; Transparent Consultation Fees
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  From everyday family consultations to maternal delivery, on-site
                  diagnostics, surgery, and rehabilitation — Ejed Clinic delivers
                  dependable, patient-first medicine in Kumba.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-white px-5 py-3.5 text-sm shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Direct Reception Desk
                </p>
                <p className="mt-0.5 font-bold text-[#0D2440]">
                  {EJED_INSTITUTION.whatsappDisplay} · Landline +237 2 22 23 04 68
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CLINIC_DEPARTMENTS.map((dept) => (
                <article
                  key={dept.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E7C7B]/45 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F4F4] text-[#0E7C7B] transition group-hover:bg-[#0E7C7B] group-hover:text-white">
                        <DepartmentIcon iconKey={dept.iconKey} />
                      </span>
                      <div className="text-right">
                        <span className="inline-block rounded-full bg-[#FAF4E8] px-3 py-1 font-editorial text-sm font-bold text-[#8A6324] ring-1 ring-[#B98B3E]/25">
                          {formatXaf(dept.feeXaf)}
                        </span>
                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Consultation Fee
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0E7C7B]">
                      {dept.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-[#0D2440]">
                      {dept.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {dept.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#F1F5F9] pt-4">
                      {dept.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E7C7B]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                    <span className="text-[11px] font-medium text-slate-500">
                      {dept.hours}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleBookDepartment(dept.name)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D2440] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0E7C7B]"
                    >
                      <span>Book Appointment</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}

              {/* Editorial Art-Directed Campus Visual Card (6th grid slot) */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0D2440] bg-[#0D2440] text-white shadow-md">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="/images/hero-campus.jpg"
                    alt="Ejed Clinic reception desk and patient consultation atrium on Buea Road, Kumba"
                    className="h-full w-full object-cover object-left"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2440] via-[#0D2440]/35 to-transparent" />
                  <span className="absolute left-5 top-4 rounded-full bg-[#08172B]/80 px-3 py-1 text-[11px] font-semibold text-[#F3D79B] backdrop-blur-sm">
                    Integrated Clinical Campus
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 pt-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Walk-In Care &amp; Priority Scheduled Visits
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Booking online reserves your clinical slot in advance and prepares
                      your patient file at our Buea Road reception desk before you arrive.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleOpenPortal("appointment")}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E7C7B] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0A6261]"
                    >
                      <span>Reserve a Clinic Slot</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        "Hello Ejed Clinic Kumba, I would like to inquire about an urgent consultation."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#4FD1C5]" />
                      <span>Speak with Reception on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Pillar 2 — EHIMBS Accredited HND Programs Showcase */}
        <section id="ehimbs" className="bg-navy-mesh scroll-mt-24 py-20 text-white lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#B98B3E]/45 bg-[#B98B3E]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3D79B]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Pillar II · EHIMBS · MINESUP Authorized
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ejed Higher Institute of Management and Biomedical Sciences
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  Authorized by Cameroon&apos;s{" "}
                  <strong className="font-semibold text-white">
                    Ministry of Higher Education (MINESUP)
                  </strong>
                  , EHIMBS bridges academic distinction with real-world practice — placing
                  students directly into supervised clinical rotations inside{" "}
                  <strong className="font-semibold text-[#F3D79B]">Ejed Clinic</strong>.
                </p>
              </div>

              <div className="rounded-2xl border border-[#B98B3E]/35 bg-white/5 px-5 py-4 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F3D79B]">
                  Application / Registration Fee
                </p>
                <p className="mt-1 font-editorial text-2xl font-bold text-white">
                  {formatXaf(EJED_INSTITUTION.admissionFeeXaf)}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  2026/2027 &amp; 2027/2028 Intakes Open
                </p>
              </div>
            </div>

            {/* Faculty Filter Bar */}
            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: "All", label: "All MINESUP HND Programs (6)" },
                    { key: "Biomedical Sciences", label: "Biomedical Sciences (4)" },
                    { key: "Management Sciences", label: "Management Sciences (2)" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFacultyFilter(tab.key)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      facultyFilter === tab.key
                        ? "bg-[#B98B3E] text-[#08172B] shadow-sm"
                        : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-300">
                Entry: GCE A-Level, Baccalauréat, GCE O-Level + Foundation, or Mature Entry
              </p>
            </div>

            {/* HND Programs Grid */}
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPrograms.map((program) => {
                const isBiomedical = program.faculty === "Biomedical Sciences";
                return (
                  <article
                    key={program.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B98B3E]/55 hover:bg-white/[0.09]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                            isBiomedical
                              ? "bg-[#0E7C7B]/30 text-[#6EE7DF]"
                              : "bg-[#B98B3E]/25 text-[#F3D79B]"
                          }`}
                        >
                          <ProgramIcon iconKey={program.iconKey} />
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                            isBiomedical
                              ? "bg-[#0E7C7B]/25 text-[#6EE7DF]"
                              : "bg-[#B98B3E]/20 text-[#F3D79B]"
                          }`}
                        >
                          {program.faculty}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                        {program.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#F3D79B]">
                        {program.credential} · {program.duration}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {program.summary}
                      </p>

                      <div className="mt-4 rounded-xl border border-white/10 bg-[#08172B]/55 px-3.5 py-3">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4FD1C5]">
                          Practical Training Advantage
                        </p>
                        <p className="mt-1 text-xs text-slate-200">
                          {program.clinicalTrack}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {program.careerPaths.map((role) => (
                          <span
                            key={role}
                            className="rounded-md bg-white/8 px-2.5 py-1 text-[11px] text-slate-200"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">
                          Application Fee
                        </p>
                        <p className="text-sm font-bold text-white">
                          {formatXaf(program.registrationFeeXaf)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleApplyProgram(program.name)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#B98B3E] px-4 py-2.5 text-xs font-bold text-[#08172B] transition hover:bg-[#D1A455]"
                      >
                        <span>Apply for This Program</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Dual-Mode Online Portal (#portal) */}
        <OnlinePortalSection
          activeTab={portalTab}
          onTabChange={setPortalTab}
          selectedDepartment={selectedDepartment}
          onDepartmentChange={setSelectedDepartment}
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
          onTrackCode={handleTrackFromReceipt}
        />

        {/* 6. Live Appointment & Admission Status Tracker (#track) */}
        <StatusTrackerSection externalCode={trackedCode} />

        {/* 7. Heritage & Leadership Story (#heritage) */}
        <section
          id="heritage"
          className="scroll-mt-24 bg-white py-20 lg:py-24 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#B98B3E]/30 bg-[#FAF4E8] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6324]">
                  <Award className="h-3.5 w-3.5" />
                  Institutional Heritage · Est. ~1976
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0D2440] sm:text-4xl">
                  Nearly Five Decades of Healing &amp; Academic Stewardship in Kumba
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Founded around <strong className="font-semibold text-[#0D2440]">1976</strong>{" "}
                  by the pioneering physician{" "}
                  <strong className="font-semibold text-[#0D2440]">
                    the late Dr. S.N. Nzume
                  </strong>
                  , Ejed Medical Foundation began with an enduring civic promise: to place
                  dignified, dependable clinical healthcare within reach of families across
                  Kumba, Meme Division, and Cameroon&apos;s South West Region.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Today, under the stewardship of{" "}
                  <strong className="font-semibold text-[#0D2440]">
                    Dr. Nzume Gilbert Nkwelle
                  </strong>
                  , that legacy thrives across two synergistic pillars — combining
                  multi-departmental hospital services at{" "}
                  <strong className="font-semibold text-[#0D2440]">Ejed Clinic</strong>{" "}
                  with MINESUP-authorized professional education at{" "}
                  <strong className="font-semibold text-[#0D2440]">EHIMBS</strong>, where
                  the next generation of nurses, midwives, lab scientists, physiotherapists,
                  and managers train directly in an active clinical environment.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#B98B3E]">
                      Founding Vision (~1976)
                    </p>
                    <p className="mt-1.5 font-editorial text-base font-bold text-[#0D2440]">
                      Late Dr. S.N. Nzume
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Established Kumba&apos;s trusted community clinic rooted in ethical
                      clinical diagnosis and patient compassion.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#0E7C7B]">
                      Current Institutional Leadership
                    </p>
                    <p className="mt-1.5 font-editorial text-base font-bold text-[#0D2440]">
                      Dr. Nzume Gilbert Nkwelle
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Expanding diagnostic, surgical, and MINESUP-accredited higher
                      education excellence on Buea Road.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#0D2440] shadow-xl">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src="/images/hero-campus.jpg"
                      alt="Ejed Medical Foundation Buea Road courtyard and clinical wing in Kumba"
                      className="h-full w-full object-cover object-right"
                    />
                  </div>
                  <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#08172B] px-4 py-5 text-center text-white">
                    <div>
                      <p className="font-editorial text-xl font-bold text-[#F3D79B] sm:text-2xl">
                        ~1976
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-300">Year Founded</p>
                    </div>
                    <div>
                      <p className="font-editorial text-xl font-bold text-[#4FD1C5] sm:text-2xl">
                        5 Units
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-300">
                        Clinical Care
                      </p>
                    </div>
                    <div>
                      <p className="font-editorial text-xl font-bold text-white sm:text-2xl">
                        6 HNDs
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-300">
                        MINESUP Accredited
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Contact & General Inquiry Section (#contact) */}
        <ContactInquirySection />
      </main>

      {/* Institutional Footer */}
      <footer className="border-t border-white/10 bg-[#08172B] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <EjedCrest className="h-10 w-10 shrink-0" />
                <div>
                  <p className="font-editorial text-base font-bold text-white">
                    Ejed Medical Foundation
                  </p>
                  <p className="text-[11px] text-[#F3D79B]">
                    Ejed Clinic &amp; EHIMBS · Est. 1976
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Pioneering healthcare and MINESUP-authorized higher education in Kumba,
                Cameroon. Founded by the late Dr. S.N. Nzume; currently managed by Dr.
                Nzume Gilbert Nkwelle.
              </p>
            </div>

            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-white">
                Ejed Clinic Services
              </h3>
              <ul className="mt-4 space-y-2 text-xs">
                {CLINIC_DEPARTMENTS.map((dept) => (
                  <li key={dept.id}>
                    <button
                      type="button"
                      onClick={() => handleBookDepartment(dept.name)}
                      className="text-left text-slate-400 transition hover:text-[#4FD1C5]"
                    >
                      {dept.shortName} ({formatXaf(dept.feeXaf)})
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-white">
                EHIMBS HND Programs
              </h3>
              <ul className="mt-4 space-y-2 text-xs">
                {EHIMBS_PROGRAMS.map((prog) => (
                  <li key={prog.id}>
                    <button
                      type="button"
                      onClick={() => handleApplyProgram(prog.name)}
                      className="text-left text-slate-400 transition hover:text-[#F3D79B]"
                    >
                      {prog.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-white">
                Campus &amp; Registry
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
                <li>Buea Road (Adjacent to FOKOU), P.O. Box 343, Kumba, SW Cameroon</li>
                <li>WhatsApp: {EJED_INSTITUTION.whatsappDisplay}</li>
                <li>Lines: +237 6 51 27 71 15 / +237 6 93 49 66 01</li>
                <li>Landline: +237 2 22 23 04 68</li>
                <li>
                  Email:{" "}
                  <a
                    href={`mailto:${EJED_INSTITUTION.primaryEmail}`}
                    className="text-slate-200 hover:underline"
                  >
                    {EJED_INSTITUTION.primaryEmail}
                  </a>
                </li>
                <li className="pt-2">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#F3D79B] hover:underline"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Staff &amp; Admissions Admin Portal</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Ejed Medical Foundation (Ejed Clinic &amp;
              EHIMBS). All rights reserved.
            </p>
            <p>Buea Road, Kumba · South West Region, Cameroon</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={buildWhatsAppUrl(
          "Hello Ejed Medical Foundation (Ejed Clinic & EHIMBS) Kumba, I would like assistance."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ejed Medical Foundation on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#0E7C7B] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#08172B]/25 ring-2 ring-white/80 transition hover:scale-[1.03] hover:bg-[#0A6261]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Ejed</span>
      </a>
    </div>
  );
}
