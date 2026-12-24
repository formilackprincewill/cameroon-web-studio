"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  KeyRound,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import type {
  AdminDashboardSummary,
  BusinessInquiry,
  StudioRecord,
} from "@/lib/types";

function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-US").format(Math.round(amount || 0))} XAF`;
}

export default function CapitolAdminPage() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<StudioRecord[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiry[]>([]);
  const [summary, setSummary] = useState<AdminDashboardSummary>({
    total_records: 0,
    confirmed_or_active: 0,
    projected_revenue_xaf: 0,
    new_inquiries: 0,
  });
  const [tab, setTab] = useState<"records" | "inquiries">("records");
  const [kindFilter, setKindFilter] = useState<"all" | "room" | "banquet">("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadDashboard = useCallback(async (pinToUse: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid Owner PIN.");
        setLoading(false);
        return;
      }
      setActivePin(pinToUse);
      setRecords(data.records || []);
      setInquiries(data.inquiries || []);
      setSummary(
        data.summary || {
          total_records: 0,
          confirmed_or_active: 0,
          projected_revenue_xaf: 0,
          new_inquiries: 0,
        }
      );
    } catch {
      setError("Network error while loading dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    await loadDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    status: string
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status,
        }),
      });
      if (res.ok) {
        await loadDashboard(activePin);
      }
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredRecords = records.filter((r) =>
    kindFilter === "all" ? true : r.record_kind === kindFilter
  );

  if (!activePin) {
    return (
      <main className="min-h-screen bg-[#F9F6F0] text-[#1B1410] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-[#E5DDD0] bg-white p-8 shadow-xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#BC8A3E] hover:underline mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Capitol Hotel Residence
          </Link>

          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-[#1B1410] text-[#BC8A3E] flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-semibold">
                Front-Desk &amp; Events Portal
              </h1>
              <p className="text-xs text-[#6B5E53]">
                Capitol Hotel Residence · Clerks Quarters, Buea
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#5A4E45]">
            Enter your management PIN to view live room bookings, banquet hall
            requests, and guest inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A4E45] mb-1.5">
                Management PIN
              </label>
              <div className="relative">
                <KeyRound className="h-4 w-4 text-[#BC8A3E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN (e.g. 2370)"
                  className="w-full rounded-xl border border-[#DFD6C7] bg-[#FAF7F2] pl-10 pr-4 py-3 text-sm outline-none focus:border-[#BC8A3E]"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#1B1410] py-3 text-sm font-semibold text-[#F9F6F0] hover:bg-[#2E231D] transition disabled:opacity-60"
            >
              {loading ? "Verifying PIN..." : "Unlock Front-Desk Portal"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#7D6E62]">
            Demo PIN: <span className="font-mono font-semibold text-[#1B1410]">2370</span>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F9F6F0] text-[#1B1410] pb-16">
      <header className="sticky top-0 z-20 border-b border-[#E5DDD0] bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#1B1410] text-[#BC8A3E] flex items-center justify-center font-serif font-bold">
              CH
            </div>
            <div>
              <h1 className="font-serif text-xl font-semibold">
                Capitol Hotel Residence — Operations
              </h1>
              <p className="text-xs text-[#6B5E53]">
                Clerks Quarters, Buea · Live Supabase Ledger
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => loadDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD6C7] bg-white px-3 py-2 text-xs font-semibold hover:bg-[#FAF7F2]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD6C7] bg-white px-3 py-2 text-xs font-semibold hover:bg-[#FAF7F2]"
            >
              View Site
            </Link>
            <button
              onClick={() => {
                setActivePin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B1410] px-3 py-2 text-xs font-semibold text-white hover:bg-[#2E231D]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 pt-8 space-y-8">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B5E53]">
              <span>Projected Revenue</span>
              <Wallet className="h-4 w-4 text-[#BC8A3E]" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-[#1B1410]">
              {formatXaf(summary.projected_revenue_xaf)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B5E53]">
              <span>Total Reservations</span>
              <Calendar className="h-4 w-4 text-[#243F34]" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-[#1B1410]">
              {summary.total_records}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B5E53]">
              <span>Confirmed / Active</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-emerald-800">
              {summary.confirmed_or_active}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B5E53]">
              <span>New Inquiries</span>
              <Mail className="h-4 w-4 text-[#BC8A3E]" />
            </div>
            <p className="mt-2 font-serif text-2xl font-bold text-[#1B1410]">
              {summary.new_inquiries}
            </p>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-xl border border-[#E5DDD0] bg-white p-1">
            <button
              onClick={() => setTab("records")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                tab === "records"
                  ? "bg-[#1B1410] text-white"
                  : "text-[#5A4E45] hover:text-[#1B1410]"
              }`}
            >
              Reservations ({records.length})
            </button>
            <button
              onClick={() => setTab("inquiries")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                tab === "inquiries"
                  ? "bg-[#1B1410] text-white"
                  : "text-[#5A4E45] hover:text-[#1B1410]"
              }`}
            >
              Guest Inquiries ({inquiries.length})
            </button>
          </div>

          {tab === "records" && (
            <div className="flex items-center gap-2">
              {(["all", "room", "banquet"] as const).map((k) => (
                <button
                  key={k}
                  onClick={() => setKindFilter(k)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize border transition ${
                    kindFilter === k
                      ? "border-[#243F34] bg-[#243F34] text-white"
                      : "border-[#DFD6C7] bg-white text-[#5A4E45]"
                  }`}
                >
                  {k === "all" ? "All Bookings" : k === "room" ? "Rooms" : "Banquet & Events"}
                </button>
              ))}
            </div>
          )}
        </div>

        {tab === "records" ? (
          <div className="space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#E5DDD0] bg-white p-10 text-center text-sm text-[#6B5E53]">
                No reservations found for this filter.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-2xl border border-[#E5DDD0] bg-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#FAF7F2] border border-[#E5DDD0]">
                        {rec.booking_code}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#243F34]/10 text-[#243F34]">
                        {rec.record_kind}
                      </span>
                      <span className="text-xs font-semibold capitalize px-2.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                        {rec.status}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-semibold">
                      {rec.selection_title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A4E45]">
                      <span className="font-semibold text-[#1B1410]">
                        {rec.customer_name}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-[#BC8A3E]" />
                        {rec.customer_phone}
                      </span>
                      {rec.scheduled_date && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#BC8A3E]" />
                          {rec.scheduled_date}
                          {rec.end_date ? ` → ${rec.end_date}` : ""}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-[#BC8A3E]" />
                        {rec.quantity_or_guests} guest(s)
                      </span>
                    </div>

                    {rec.notes && (
                      <p className="text-xs text-[#6B5E53] italic">
                        Note: {rec.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
                    <p className="font-serif text-xl font-bold text-[#1B1410]">
                      {formatXaf(rec.total_xaf)}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {(["confirmed", "checked_in", "completed", "cancelled"] as const).map(
                        (st) => (
                          <button
                            key={st}
                            disabled={updatingId === rec.id || rec.status === st || !rec.id}
                            onClick={() => rec.id && handleStatusUpdate("record", rec.id, st)}
                            className="rounded-lg border border-[#DFD6C7] bg-[#FAF7F2] px-2.5 py-1 text-xs font-semibold capitalize hover:bg-[#1B1410] hover:text-white transition disabled:opacity-40"
                          >
                            {st.replace("_", " ")}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#E5DDD0] bg-white p-10 text-center text-sm text-[#6B5E53]">
                No guest inquiries yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-[#E5DDD0] bg-white p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{inq.sender_name || inq.customer_name || "Guest"}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E5DDD0] capitalize">
                        {inq.status}
                      </span>
                    </div>
                    {inq.subject && (
                      <p className="text-xs font-semibold text-[#BC8A3E]">
                        {inq.subject}
                      </p>
                    )}
                    <p className="text-sm text-[#4A3F37]">{inq.message}</p>
                    <div className="flex items-center gap-4 text-xs text-[#6B5E53] pt-1">
                      <span>{inq.sender_phone || inq.customer_phone || ""}</span>
                      {(inq.sender_email || inq.customer_email) && (
                        <span>{inq.sender_email || inq.customer_email}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`https://wa.me/${(inq.sender_phone || inq.customer_phone || "").replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#243F34] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <button
                      disabled={updatingId === inq.id || inq.status === "replied"}
                      onClick={() => handleStatusUpdate("inquiry", inq.id, "replied")}
                      className="rounded-lg border border-[#DFD6C7] px-3 py-1.5 text-xs font-semibold hover:bg-[#1B1410] hover:text-white disabled:opacity-40"
                    >
                      Mark Replied
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
