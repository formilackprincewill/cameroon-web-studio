"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  DollarSign,
  Lock,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { BUSINESS_NAME, DEMO_ADMIN_PIN, formatUsd } from "@/lib/catalog";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  bookings?: AdminRecord[];
  inquiries?: AdminInquiry[];
}

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
] as const;

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [unlockedPin, setUnlockedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Invalid staff PIN.");
        return;
      }

      const data = (payload.data ?? {}) as DashboardPayload;
      const loadedRecords = Array.isArray(data.records)
        ? data.records
        : Array.isArray(data.bookings)
          ? data.bookings
          : Array.isArray(payload.data)
            ? (payload.data as AdminRecord[])
            : [];
      const loadedInquiries = Array.isArray(data.inquiries)
        ? data.inquiries
        : [];

      setRecords(loadedRecords);
      setInquiries(loadedInquiries);
      setUnlockedPin(pinToUse);
    } catch {
      setError("Unable to connect to the studio dashboard right now.");
    } finally {
      setLoading(false);
    }
  }

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!unlockedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);

    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: unlockedPin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Failed to update appointment status.");
        return;
      }

      setRecords((prev) =>
        prev.map((rec) =>
          rec.reference_code === referenceCode
            ? { ...rec, status: nextStatus }
            : rec
        )
      );
      setToast(`Updated ${referenceCode} to ${nextStatus.replace("_", " ")}.`);
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (statusFilter === "all") return records;
    return records.filter((r) => r.status === statusFilter);
  }, [records, statusFilter]);

  const metrics = useMemo(() => {
    const active = records.filter((r) => r.status !== "cancelled");
    const revenueUsd = active.reduce(
      (sum, r) => sum + Number(r.total_xaf ?? 0),
      0
    );
    const pendingCount = records.filter((r) => r.status === "pending").length;
    const confirmedCount = records.filter(
      (r) => r.status === "confirmed" || r.status === "in_progress"
    ).length;

    return {
      totalBookings: records.length,
      pendingCount,
      confirmedCount,
      revenueUsd,
    };
  }, [records]);

  if (!unlockedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9F7] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#1F1523]/12 bg-white p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C4E63] hover:text-[#1F1523]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Studio
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EFE9] px-3 py-1 text-[11px] font-semibold text-[#3D6B59]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Staff Only
            </span>
          </div>

          <div className="mt-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1F1523] text-[#C89B4F]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-editorial mt-4 text-2xl font-semibold text-[#1F1523]">
              {BUSINESS_NAME} Staff Portal
            </h1>
            <p className="mt-1.5 text-sm text-[#5C4E63]">
              Enter your studio PIN to manage Silver Spring appointments, USD
              revenue, and custom hair inquiries.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
              >
                Staff PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                required
                placeholder="Enter PIN (Demo: 2370)"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-center text-lg font-semibold tracking-[0.3em] text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-center text-xs text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#1F1523] py-3.5 text-sm font-semibold text-[#FAF9F7] transition-all hover:bg-[#2E2034] disabled:opacity-60"
            >
              {loading ? "Unlocking Dashboard..." : "Unlock Studio Dashboard"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#5C4E63]">
            Demo PIN:{" "}
            <button
              type="button"
              onClick={() => {
                setPin(DEMO_ADMIN_PIN);
                void fetchDashboard(DEMO_ADMIN_PIN);
              }}
              className="font-semibold text-[#3D6B59] underline underline-offset-4"
            >
              {DEMO_ADMIN_PIN}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7] pb-16">
      {/* Top Bar */}
      <header className="border-b border-[#1F1523]/10 bg-[#1F1523] text-[#FAF9F7]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C89B4F]/20 text-[#C89B4F]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-editorial text-lg font-semibold text-white">
                {BUSINESS_NAME} · Staff Admin Portal
              </h1>
              <p className="text-xs text-white/65">
                8313 Fenton St, Suite #4 · Silver Spring, MD (USD)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(unlockedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C89B4F] px-4 py-2 text-xs font-semibold text-[#1F1523] hover:bg-[#E8D5B0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-[#3D6B59]/25 bg-[#EAF2EE] px-4 py-3 text-sm font-medium text-[#3D6B59]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {toast}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#1F1523]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5C4E63]">
              <span>Booked Value (USD)</span>
              <DollarSign className="h-4 w-4 text-[#3D6B59]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#1F1523]">
              {formatUsd(metrics.revenueUsd)}
            </p>
            <p className="mt-1 text-xs text-[#5C4E63]">
              Excludes cancelled bookings
            </p>
          </div>

          <div className="rounded-2xl border border-[#1F1523]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5C4E63]">
              <span>Total Appointments</span>
              <Calendar className="h-4 w-4 text-[#C89B4F]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#1F1523]">
              {metrics.totalBookings}
            </p>
            <p className="mt-1 text-xs text-[#5C4E63]">
              {metrics.pendingCount} awaiting confirmation
            </p>
          </div>

          <div className="rounded-2xl border border-[#1F1523]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5C4E63]">
              <span>Confirmed / Active</span>
              <Users className="h-4 w-4 text-[#3D6B59]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#1F1523]">
              {metrics.confirmedCount}
            </p>
            <p className="mt-1 text-xs text-[#5C4E63]">
              Ready for Suite #4 chair
            </p>
          </div>

          <div className="rounded-2xl border border-[#1F1523]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5C4E63]">
              <span>Custom Inquiries</span>
              <MessageSquare className="h-4 w-4 text-[#C89B4F]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#1F1523]">
              {inquiries.length}
            </p>
            <p className="mt-1 text-xs text-[#5C4E63]">
              Color blends & group quotes
            </p>
          </div>
        </div>

        {/* Appointments Table */}
        <section className="mt-8 rounded-3xl border border-[#1F1523]/10 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F1523]/10 pb-4">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#1F1523]">
                Salon Appointments
              </h2>
              <p className="text-xs text-[#5C4E63]">
                Update status live—clients see changes instantly in the tracker.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["all", ...STATUS_OPTIONS].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    statusFilter === status
                      ? "bg-[#1F1523] text-white"
                      : "bg-[#F3EFE9] text-[#5C4E63] hover:text-[#1F1523]"
                  }`}
                >
                  {status.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>

          {filteredRecords.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#5C4E63]">
              No appointments match this filter yet.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#1F1523]/10 text-xs uppercase tracking-wider text-[#5C4E63]">
                    <th className="py-3 pr-4">Code</th>
                    <th className="py-3 pr-4">Client</th>
                    <th className="py-3 pr-4">Style Summary</th>
                    <th className="py-3 pr-4">Date & Time</th>
                    <th className="py-3 pr-4">Total (USD)</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F1523]/8">
                  {filteredRecords.map((rec) => (
                    <tr key={rec.reference_code} className="align-top">
                      <td className="py-4 pr-4 font-mono text-xs font-bold text-[#1F1523]">
                        {rec.reference_code}
                      </td>
                      <td className="py-4 pr-4">
                        <p className="font-semibold text-[#1F1523]">
                          {rec.customer_name}
                        </p>
                        <p className="text-xs text-[#5C4E63]">
                          {rec.customer_phone}
                        </p>
                      </td>
                      <td className="max-w-xs py-4 pr-4 text-xs leading-relaxed text-[#1F1523]/85">
                        {rec.summary || "Braiding Appointment"}
                      </td>
                      <td className="py-4 pr-4 text-xs text-[#1F1523]">
                        <p className="font-medium">
                          {rec.scheduled_date || "TBD"}
                        </p>
                        <p className="text-[#5C4E63]">
                          {rec.scheduled_time || ""}
                        </p>
                      </td>
                      <td className="font-editorial py-4 pr-4 text-base font-bold text-[#3D6B59]">
                        {formatUsd(Number(rec.total_xaf ?? 0))}
                      </td>
                      <td className="py-4">
                        <select
                          aria-label={`Status for ${rec.reference_code}`}
                          value={rec.status}
                          disabled={updatingCode === rec.reference_code}
                          onChange={(e) =>
                            void handleStatusChange(
                              rec.reference_code,
                              e.target.value
                            )
                          }
                          className="rounded-lg border border-[#1F1523]/15 bg-[#FAF9F7] px-3 py-1.5 text-xs font-semibold capitalize text-[#1F1523] focus:border-[#C89B4F] focus:outline-none disabled:opacity-50"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt.replace("_", " ")}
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

        {/* Custom Inquiries */}
        <section className="mt-8 rounded-3xl border border-[#1F1523]/10 bg-white p-6 shadow-sm">
          <h2 className="font-editorial text-2xl font-semibold text-[#1F1523]">
            Custom Style & Group Inquiries
          </h2>
          {inquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#5C4E63]">
              No customer inquiries submitted yet.
            </p>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? `${inq.customer_phone}-${idx}`}
                  className="rounded-2xl border border-[#1F1523]/10 bg-[#FAF9F7] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[#1F1523]">
                        {inq.customer_name}
                      </p>
                      <p className="text-xs text-[#5C4E63]">
                        {inq.customer_phone}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#1F1523]/85">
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
