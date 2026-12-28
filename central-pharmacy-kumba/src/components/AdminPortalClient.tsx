"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Cross,
  Lock,
  MessageSquare,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_NAME, DEMO_ADMIN_PIN, formatXaf } from "@/lib/catalog";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  inquiries?: AdminInquiry[];
}

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "ready",
  "completed",
  "cancelled",
] as const;

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Invalid staff PIN.");
        return;
      }

      const payload = (json.data ?? {}) as DashboardPayload;
      setRecords(Array.isArray(payload.records) ? payload.records : []);
      setInquiries(Array.isArray(payload.inquiries) ? payload.inquiries : []);
      setAuthenticatedPin(pinToUse);
    } catch {
      setError("Network error while loading staff dashboard.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(referenceCode: string, nextStatus: string) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not update status.");
        return;
      }

      setRecords((prev) =>
        prev.map((rec) =>
          rec.reference_code === referenceCode
            ? { ...rec, status: nextStatus }
            : rec
        )
      );
      setToast(`Updated ${referenceCode} to "${nextStatus}".`);
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    return records.filter((rec) => {
      const matchesStatus =
        statusFilter === "all" ||
        rec.status?.toLowerCase() === statusFilter.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        rec.reference_code?.toLowerCase().includes(q) ||
        rec.customer_name?.toLowerCase().includes(q) ||
        rec.customer_phone?.toLowerCase().includes(q) ||
        rec.summary?.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [records, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const total = records.length;
    const pending = records.filter(
      (r) => r.status?.toLowerCase() === "pending"
    ).length;
    const ready = records.filter(
      (r) =>
        r.status?.toLowerCase() === "ready" ||
        r.status?.toLowerCase() === "confirmed"
    ).length;
    const revenueXaf = records
      .filter((r) => r.status?.toLowerCase() !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return { total, pending, ready, revenueXaf };
  }, [records]);

  if (!authenticatedPin) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center px-4 py-12">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4F6C] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {BUSINESS_NAME}
          </Link>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-7 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B4F6C] text-white">
                <Cross className="h-5 w-5 text-emerald-300" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="font-editorial text-xl font-bold text-[#0F172A]">
                  Pharmacy Staff Portal
                </h1>
                <p className="text-xs text-slate-500">
                  {BUSINESS_NAME} · BP 215
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="staff-pin"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Pharmacist / Staff PIN
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="staff-pin"
                    type="password"
                    inputMode="numeric"
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter 4-digit PIN"
                    className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-3 pl-10 pr-4 text-sm tracking-widest text-[#0F172A] focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Demo Staff PIN:{" "}
                  <button
                    type="button"
                    onClick={() => setPin(DEMO_ADMIN_PIN)}
                    className="font-mono font-semibold text-[#0B4F6C] hover:underline cursor-pointer"
                  >
                    {DEMO_ADMIN_PIN}
                  </button>
                </p>
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B4F6C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#07384E] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                {loading ? "Verifying PIN..." : "Unlock Dispensing Dashboard"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B4F6C] text-white">
              <Cross className="h-5 w-5 text-emerald-300" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-bold text-[#0F172A]">
                {BUSINESS_NAME} — Staff Console
              </h1>
              <p className="text-xs text-slate-500">
                Live Prescription Refills, Consultations &amp; Stock Inquiries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B4F6C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#07384E]"
            >
              View Storefront
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {toast && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-[#15803D]">
            <CheckCircle2 className="h-4 w-4" />
            {toast}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Orders &amp; Consults
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#0F172A]">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Pending Verification
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-amber-600">
              {stats.pending}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Confirmed / Ready
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#15803D]">
              {stats.ready}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Guide Value (Active)
            </p>
            <p className="mt-2 font-editorial text-2xl font-bold text-[#0B4F6C]">
              {formatXaf(stats.revenueXaf)}
            </p>
          </div>
        </div>

        {/* Orders & Consultations Queue */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-[#0B4F6C]" />
              <h2 className="font-editorial text-xl font-bold text-[#0F172A]">
                Dispensing &amp; Consultation Queue
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search CPK code or patient..."
                  className="rounded-lg border border-slate-300 bg-[#F8FAFC] py-2 pl-8 pr-3 text-xs text-[#0F172A] focus:border-[#0B4F6C] focus:bg-white focus:outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#0B4F6C] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st.charAt(0).toUpperCase() + st.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredRecords.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No pharmacy orders or consultations match your current filter.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4">Reference</th>
                    <th className="py-3 pr-4">Patient / Phone</th>
                    <th className="py-3 pr-4">Schedule</th>
                    <th className="py-3 pr-4">Summary</th>
                    <th className="py-3 pr-4">Guide Total</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.map((rec) => (
                    <tr key={rec.reference_code} className="align-top">
                      <td className="py-3.5 pr-4 font-mono text-xs font-bold text-[#0B4F6C] whitespace-nowrap">
                        {rec.reference_code}
                        <span className="mt-0.5 block font-sans text-[10px] font-medium uppercase text-slate-400">
                          {rec.record_kind || "refill"}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 whitespace-nowrap">
                        <p className="font-semibold text-[#0F172A]">
                          {rec.customer_name || "—"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {rec.customer_phone || "—"}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-slate-600 whitespace-nowrap">
                        <p className="font-medium text-[#0F172A]">
                          {rec.scheduled_date || "—"}
                        </p>
                        <p>{rec.scheduled_time || ""}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-slate-700 max-w-xs">
                        {rec.summary || "—"}
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-xs text-[#0F172A] whitespace-nowrap">
                        {typeof rec.total_xaf === "number"
                          ? formatXaf(rec.total_xaf)
                          : "—"}
                      </td>
                      <td className="py-3.5 whitespace-nowrap">
                        <select
                          value={rec.status}
                          disabled={updatingCode === rec.reference_code}
                          onChange={(e) =>
                            void handleStatusUpdate(
                              rec.reference_code,
                              e.target.value
                            )
                          }
                          aria-label={`Update status for ${rec.reference_code}`}
                          className="rounded-lg border border-slate-300 bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none cursor-pointer"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st.charAt(0).toUpperCase() + st.slice(1)}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Stock & Clinic Supply Inquiries */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
            <MessageSquare className="h-5 w-5 text-[#15803D]" />
            <h2 className="font-editorial text-xl font-bold text-[#0F172A]">
              Medication Availability &amp; Clinic Inquiries ({inquiries.length})
            </h2>
          </div>

          {inquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No stock or clinic supply inquiries yet.
            </p>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? `${inq.customer_phone}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#0F172A]">
                      {inq.customer_name || "Patient / Clinic"}
                    </p>
                    <span className="text-xs font-medium text-[#0B4F6C]">
                      {inq.customer_phone || ""}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {inq.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
