"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Baby,
  Bone,
  Calendar,
  Clock,
  Ear,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Phone,
  Scissors,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  UserCheck,
  Wind,
  X,
} from "lucide-react";
import {
  CLINIC_INFO,
  CONSULTATION_SERVICES,
  formatXaf,
  INSURANCE_PARTNERS,
  MEDICAL_DEPARTMENTS,
  type ConsultationServiceId,
  type DepartmentCategory,
  type MedicalDepartment,
} from "@/lib/clinic-data";
import { AppointmentScheduler } from "./AppointmentScheduler";
import { AppointmentTracker } from "./AppointmentTracker";
import { ClinicLogo } from "./ClinicLogo";
import { InquirySection } from "./InquirySection";
import { useLanguage } from "./LanguageContext";
import { LanguageToggle } from "./LanguageToggle";

function DepartmentIcon({ icon }: { icon: MedicalDepartment["icon"] }) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "siren":
      return <Siren className={cls} />;
    case "stethoscope":
      return <Stethoscope className={cls} />;
    case "heart":
      return <HeartPulse className={cls} />;
    case "scalpel":
      return <Scissors className={cls} />;
    case "baby":
      return <Baby className={cls} />;
    case "child":
      return <UserCheck className={cls} />;
    case "wind":
      return <Wind className={cls} />;
    case "activity":
      return <Activity className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "bone":
      return <Bone className={cls} />;
    case "ear":
      return <Ear className={cls} />;
    case "microscope":
      return <Microscope className={cls} />;
  }
}

export function ClinicHome() {
  const { lang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deptFilter, setDeptFilter] = useState<"all" | DepartmentCategory>("all");

  // Shared booking pre-fill state
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string>("medecine-generale");
  const [selectedServiceId, setSelectedServiceId] =
    useState<ConsultationServiceId>("medecine-generale");
  const [selectedUrgent, setSelectedUrgent] = useState<boolean>(false);
  const [selectionNonce, setSelectionNonce] = useState<number>(0);

  // Tracker handoff state
  const [trackedCode, setTrackedCode] = useState<string | undefined>(undefined);
  const [trackedNonce, setTrackedNonce] = useState<number>(0);

  const filteredDepartments =
    deptFilter === "all"
      ? MEDICAL_DEPARTMENTS
      : MEDICAL_DEPARTMENTS.filter((d) => d.category === deptFilter);

  const handleBookFromDepartment = (dept: MedicalDepartment) => {
    setSelectedDepartmentId(dept.id);
    setSelectedServiceId(dept.serviceId);
    setSelectedUrgent(Boolean(dept.defaultUrgent));
    setSelectionNonce((n) => n + 1);

    const el = document.getElementById("rdv");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleTrackFromReceipt = (code: string) => {
    setTrackedCode(code);
    setTrackedNonce((n) => n + 1);
    const el = document.getElementById("suivi");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const getServicePrice = (serviceId: ConsultationServiceId) => {
    const svc = CONSULTATION_SERVICES.find((s) => s.id === serviceId);
    return svc ? svc.priceXaf : 15000;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B2545]">
      {/* 1. Top 24/7 Emergency Hotline Bar */}
      <div className="bg-[#C83E3B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 font-extrabold tracking-wider uppercase">
              <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
              {t.emergencyBar.badge}
            </span>
            <a
              href={`tel:+${CLINIC_INFO.whatsappRaw}`}
              className="inline-flex items-center gap-1.5 font-bold hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.emergencyBar.hotlineLabel}</span>
              <span>{CLINIC_INFO.whatsappDisplay}</span>
            </a>
            <span className="hidden md:inline text-white/50">|</span>
            <span className="hidden md:inline text-white/90">
              {t.emergencyBar.landlinesLabel} {CLINIC_INFO.landline1Display} /{" "}
              {CLINIC_INFO.landline2Display}
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-1.5 text-white/95 font-medium">
            <MapPin className="h-3.5 w-3.5" />
            <span>{t.emergencyBar.locationShort}</span>
          </div>
        </div>
      </div>

      {/* 2. Sticky Institutional Header */}
      <header className="sticky top-0 z-40 border-b border-[#0B2545]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="min-w-0">
            <ClinicLogo subtitle={t.nav.subtitle} />
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[#0B2545]/85 lg:flex">
            <a href="#departements" className="transition hover:text-[#0E7C7B]">
              {t.nav.departments}
            </a>
            <a href="#plateau" className="transition hover:text-[#0E7C7B]">
              {t.nav.careWing}
            </a>
            <a href="#rdv" className="transition hover:text-[#0E7C7B]">
              {t.nav.book}
            </a>
            <a href="#suivi" className="transition hover:text-[#0E7C7B]">
              {t.nav.tracker}
            </a>
            <a href="#contact" className="transition hover:text-[#0E7C7B]">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageToggle compact />
            <Link
              href="/admin"
              className="hidden items-center gap-1.5 rounded-lg border border-[#0B2545]/15 bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0B2545] transition hover:border-[#0E7C7B] hover:text-[#0E7C7B] sm:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#0E7C7B]" />
              {t.nav.admin}
            </Link>
            <a
              href="#rdv"
              className="hidden rounded-lg bg-[#0E7C7B] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#0A6160] md:inline-flex"
            >
              {t.nav.cta}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0B2545]/15 text-[#0B2545] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-semibold text-[#0B2545]">
              <a
                href="#departements"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#EBF4F8]"
              >
                {t.nav.departments}
              </a>
              <a
                href="#plateau"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#EBF4F8]"
              >
                {t.nav.careWing}
              </a>
              <a
                href="#rdv"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#EBF4F8]"
              >
                {t.nav.book}
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#EBF4F8]"
              >
                {t.nav.tracker}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#EBF4F8]"
              >
                {t.nav.contact}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#0B2545]/15 px-3 py-2 text-[#0B2545]"
              >
                <ShieldCheck className="h-4 w-4 text-[#0E7C7B]" />
                {t.nav.admin} (/admin)
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 3. Editorial Hero Section */}
        <section className="relative overflow-hidden bg-[#0B2545]">
          <div className="absolute inset-0">
            <img
              src="/images/hero-clinic.jpg"
              alt="Polyclinique du Rond-Point Maetur — Hall d'accueil et patio médical à Bonamoussadi, Douala"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#071930]/95 via-[#0B2545]/84 to-[#0B2545]/35"
              aria-hidden="true"
            />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pb-20 lg:pt-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-sky-100 backdrop-blur-xs">
                <Clock className="h-3.5 w-3.5 text-[#5EEAD4]" />
                <span>{t.hero.pill}</span>
              </div>

              <h1 className="mt-6 font-serif-display text-3xl font-bold leading-[1.18] tracking-tight text-white sm:text-5xl">
                {t.hero.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-sky-100/90 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <a
                  href="#rdv"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E7C7B] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#071930]/30 transition hover:bg-[#0A6160]"
                >
                  <Calendar className="h-4 w-4" />
                  {t.hero.primaryCta}
                </a>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C83E3B] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#071930]/30 transition hover:bg-[#A62F2C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.hero.emergencyCta}
                </a>
              </div>
            </div>

            {/* Clinical Metrics Strip */}
            <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 lg:max-w-4xl">
              {t.hero.stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/15 bg-[#071930]/70 px-4 py-3.5 backdrop-blur-md"
                >
                  <p className="font-serif-display text-lg font-bold text-[#5EEAD4] sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-sky-100/85">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 8 Verified Insurance Partners Trust Strip */}
        <section
          id="assurances"
          className="border-b border-[#0B2545]/10 bg-[#EBF4F8] py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0E7C7B]">
                  {t.insurance.eyebrow}
                </p>
                <h2 className="mt-1.5 font-serif-display text-2xl font-bold text-[#0B2545]">
                  {t.insurance.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{t.insurance.subtitle}</p>
              </div>
              <p className="text-xs font-semibold text-[#0B2545]/75">
                {t.insurance.directNote}
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {INSURANCE_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#0B2545]/10 bg-white px-3 py-4 text-center shadow-2xs transition hover:border-[#0E7C7B]/50 hover:shadow-sm"
                >
                  <ShieldCheck className="h-4 w-4 text-[#0E7C7B]" />
                  <span className="mt-1.5 text-sm font-extrabold tracking-tight text-[#0B2545]">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. All 12 Medical Departments Directory */}
        <section id="departements" className="scroll-mt-24 bg-[#F8FAFC] py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0E7C7B]">
                  {t.departments.eyebrow}
                </p>
                <h2 className="mt-2 font-serif-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl">
                  {t.departments.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {t.departments.subtitle}
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["all", t.departments.filters.all],
                    ["urgent", t.departments.filters.urgent],
                    ["primary", t.departments.filters.primary],
                    ["specialty", t.departments.filters.specialty],
                    ["diagnostic", t.departments.filters.diagnostic],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDeptFilter(key)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                      deptFilter === key
                        ? "bg-[#0B2545] text-white shadow-xs"
                        : "border border-[#0B2545]/15 bg-white text-[#0B2545]/80 hover:border-[#0E7C7B] hover:text-[#0E7C7B]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDepartments.map((dept) => {
                const isUrgentDept = dept.category === "urgent";
                const fee = getServicePrice(dept.serviceId);

                return (
                  <article
                    key={dept.id}
                    className="group flex flex-col justify-between rounded-2xl border border-[#0B2545]/10 bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#0E7C7B]/40 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            isUrgentDept
                              ? "bg-[#C83E3B]/10 text-[#C83E3B]"
                              : "bg-[#EBF4F8] text-[#0E7C7B]"
                          }`}
                        >
                          <DepartmentIcon icon={dept.icon} />
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            isUrgentDept
                              ? "bg-[#C83E3B]/10 text-[#C83E3B]"
                              : "bg-[#EBF4F8] text-[#0B2545]"
                          }`}
                        >
                          {lang === "fr" ? dept.availabilityFr : dept.availabilityEn}
                        </span>
                      </div>

                      <h3 className="mt-4 font-serif-display text-lg font-bold text-[#0B2545]">
                        {lang === "fr" ? dept.nameFr : dept.nameEn}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {lang === "fr" ? dept.descFr : dept.descEn}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {t.departments.consultationFrom}
                        </p>
                        <p className="text-sm font-extrabold text-[#0B2545]">
                          {formatXaf(fee, lang)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleBookFromDepartment(dept)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-white transition cursor-pointer ${
                          isUrgentDept
                            ? "bg-[#C83E3B] hover:bg-[#A62F2C]"
                            : "bg-[#0E7C7B] hover:bg-[#0A6160]"
                        }`}
                      >
                        {t.departments.bookBtn}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Imaging, 24/7 Lab & Inpatient Care Wing */}
        <section id="plateau" className="scroll-mt-24 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-3xl border border-[#0B2545]/10 shadow-lg">
                  <img
                    src="/images/care-wing.jpg"
                    alt="Suites d'hospitalisation, imagerie et plateau technique — Polyclinique du Rond-Point Maetur"
                    className="h-[360px] w-full object-cover sm:h-[440px]"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-[#0B2545]/90 px-4 py-3 text-white backdrop-blur-md">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#5EEAD4]">
                        {t.careWing.imageBadge}
                      </p>
                      <p className="text-sm font-semibold">
                        {lang === "fr" ? CLINIC_INFO.hoursFr : CLINIC_INFO.hoursEn}
                      </p>
                    </div>
                    <Microscope className="h-6 w-6 shrink-0 text-[#5EEAD4]" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0E7C7B]">
                  {t.careWing.eyebrow}
                </p>
                <h2 className="mt-2 font-serif-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl">
                  {t.careWing.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {t.careWing.subtitle}
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {t.careWing.features.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-2xl border border-[#0B2545]/10 bg-[#F8FAFC] p-4"
                    >
                      <h3 className="font-serif-display text-sm font-bold text-[#0B2545]">
                        {feat.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => {
                      const labDept = MEDICAL_DEPARTMENTS.find(
                        (d) => d.id === "imagerie-laboratoire"
                      );
                      if (labDept) handleBookFromDepartment(labDept);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B2545] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0E7C7B] cursor-pointer"
                  >
                    <Microscope className="h-4 w-4 text-[#5EEAD4]" />
                    {t.careWing.ctaLab}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Online Appointment Scheduler */}
        <AppointmentScheduler
          preselectedDepartmentId={selectedDepartmentId}
          preselectedServiceId={selectedServiceId}
          preselectedUrgent={selectedUrgent}
          selectionNonce={selectionNonce}
          onTrackBooking={handleTrackFromReceipt}
        />

        {/* 8. Live Patient Appointment Tracker */}
        <AppointmentTracker
          externalCode={trackedCode}
          externalNonce={trackedNonce}
        />

        {/* 9. Contact & Lab Inquiry Section */}
        <InquirySection />
      </main>

      {/* 10. Deep Navy Footer */}
      <footer className="bg-[#071930] text-sky-100">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <ClinicLogo subtitle={t.nav.subtitle} inverted />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-sky-200/80">
                {t.footer.tagline}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {INSURANCE_PARTNERS.map((p) => (
                  <span
                    key={p.name}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-sky-100/80"
                  >
                    {p.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-serif-display text-sm font-bold uppercase tracking-wider text-white">
                {t.footer.quickLinks}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-sky-200/80">
                <li>
                  <a href="#departements" className="hover:text-white">
                    {t.nav.departments}
                  </a>
                </li>
                <li>
                  <a href="#plateau" className="hover:text-white">
                    {t.nav.careWing}
                  </a>
                </li>
                <li>
                  <a href="#rdv" className="hover:text-white">
                    {t.nav.book}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-white">
                    {t.nav.tracker}
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#5EEAD4] hover:underline"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {t.footer.portalLink}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-serif-display text-sm font-bold uppercase tracking-wider text-white">
                {t.footer.contactsTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-sky-200/85">
                <li>{lang === "fr" ? CLINIC_INFO.locationFr : CLINIC_INFO.locationEn}</li>
                <li>
                  WhatsApp / Urgences:{" "}
                  <a
                    href={CLINIC_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-white hover:text-[#5EEAD4]"
                  >
                    {CLINIC_INFO.whatsappDisplay}
                  </a>
                </li>
                <li>Mobile: {CLINIC_INFO.altMobileDisplay}</li>
                <li>
                  Fixes: {CLINIC_INFO.landline1Display} / {CLINIC_INFO.landline2Display}
                </li>
                <li>Email: {CLINIC_INFO.email}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sky-200/60 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.name}. {t.footer.rights}
            </p>
            <p>{lang === "fr" ? CLINIC_INFO.hoursFr : CLINIC_INFO.hoursEn}</p>
          </div>
        </div>
      </footer>

      {/* Floating 24/7 WhatsApp Button */}
      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Urgences 24/7 Polyclinique du Rond-Point Maetur"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#0E7C7B] px-4 py-3 text-xs font-bold text-white shadow-xl shadow-[#0B2545]/30 ring-2 ring-white transition hover:scale-105 hover:bg-[#0A6160]"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5EEAD4] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#5EEAD4]" />
        </span>
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp 24/7</span>
      </a>
    </div>
  );
}
