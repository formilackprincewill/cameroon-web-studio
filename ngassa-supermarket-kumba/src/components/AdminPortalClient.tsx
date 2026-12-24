'use client';

import React, { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Wallet,
  XCircle,
} from 'lucide-react';
import {
  BUSINESS_PROFILE,
  formatXaf,
  INQUIRY_STATUS_META,
  ORDER_STATUS_META,
  type InquiryStatus,
  type OrderItemPayload,
  type OrderStatus,
} from '@/lib/catalog';
import { BrandMark } from './BrandMark';

interface AdminOrderRecord {
  id: string;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  fulfillment_type?: string;
  delivery_area?: string;
  delivery_address?: string;
  items?: OrderItemPayload[];
  subtotal_xaf?: number;
  delivery_fee_xaf?: number;
  total_xaf?: number;
  notes?: string | null;
  status: string;
  created_at?: string;
}

interface AdminInquiryRecord {
  id: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject?: string;
  message: string;
  status: string;
  created_at?: string;
}

const STATUS_FILTERS: Array<{ value: 'all' | OrderStatus; label: string }> = [
  { value: 'all', label: 'All Orders' },
  { value: 'pending', label: 'Pending' },
  { value: 'packing', label: 'Packing' },
  { value: 'out_for_delivery', label: 'Out for Delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

function formatShortDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildPhoneWhatsApp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('237')) return `https://wa.me/${digits}`;
  if (digits.length === 9 && digits.startsWith('6')) {
    return `https://wa.me/237${digits}`;
  }
  return `https://wa.me/${digits}`;
}

export function AdminPortalClient() {
  const [pinInput, setPinInput] = useState('');
  const [activePin, setActivePin] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [orders, setOrders] = useState<AdminOrderRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiryRecord[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [bannerMsg, setBannerMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [activeTab, setActiveTab] = useState<'orders' | 'inquiries'>('orders');
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const loadDashboard = useCallback(async (pin: string, isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setAuthLoading(true);
    }
    setAuthError(null);

    try {
      const res = await fetch('/api/admin/dashboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (!isRefresh) {
          setActivePin(null);
        }
        setAuthError(data.error || 'Invalid Store Portal PIN.');
        return false;
      }

      setOrders(Array.isArray(data.orders) ? data.orders : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      setActivePin(pin);
      return true;
    } catch {
      setAuthError('Unable to reach Store Portal API. Please try again.');
      return false;
    } finally {
      setAuthLoading(false);
      setRefreshing(false);
    }
  }, []);

  async function handleUnlockSubmit(e: React.FormEvent) {
    e.preventDefault();
    await loadDashboard(pinInput.trim(), false);
  }

  async function handleUpdateStatus(
    recordType: 'order' | 'inquiry',
    id: string,
    nextStatus: string
  ) {
    if (!activePin) return;
    setActionBusyId(`${recordType}:${id}`);
    setBannerMsg(null);

    try {
      const res = await fetch('/api/admin/status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pin: activePin,
          recordType,
          id,
          status: nextStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setBannerMsg({
          type: 'error',
          text: data.error || 'Could not update status.',
        });
        return;
      }

      if (recordType === 'order') {
        setOrders((prev) =>
          prev.map((o) => (o.id === id ? { ...o, status: nextStatus } : o))
        );
      } else {
        setInquiries((prev) =>
          prev.map((inq) =>
            inq.id === id ? { ...inq, status: nextStatus } : inq
          )
        );
      }
      setBannerMsg({
        type: 'success',
        text: `Updated ${recordType} status to "${nextStatus.replace(/_/g, ' ')}".`,
      });
    } catch {
      setBannerMsg({
        type: 'error',
        text: 'Network error while updating status.',
      });
    } finally {
      setActionBusyId(null);
    }
  }

  // Computed KPIs
  const kpis = useMemo(() => {
    const activeCount = orders.filter((o) =>
      ['pending', 'packing', 'out_for_delivery'].includes(o.status)
    ).length;
    const grossValueXaf = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + (Number(o.total_xaf) || 0), 0);
    const deliveryCount = orders.filter(
      (o) => (o.fulfillment_type || 'delivery') === 'delivery'
    ).length;
    const pickupCount = orders.length - deliveryCount;
    const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;

    return {
      totalOrders: orders.length,
      activeCount,
      grossValueXaf,
      deliveryCount,
      pickupCount,
      totalInquiries: inquiries.length,
      newInquiriesCount,
    };
  }, [orders, inquiries]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === 'all' || order.status === statusFilter;
      const matchesSearch =
        !q ||
        (order.booking_code || '').toLowerCase().includes(q) ||
        (order.customer_name || '').toLowerCase().includes(q) ||
        (order.customer_phone || '').toLowerCase().includes(q) ||
        (order.delivery_area || '').toLowerCase().includes(q) ||
        (order.delivery_address || '').toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [orders, statusFilter, searchQuery]);

  // PIN Lock Screen
  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F4] px-4 py-12">
        <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#D5E2DA] bg-white shadow-xl shadow-[#1B4332]/8">
          <div className="bg-[#1B4332] px-7 py-7 text-[#FAF8F4]">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10 ring-1 ring-white/25" />
              <div>
                <span className="font-editorial block text-xl font-semibold">
                  {BUSINESS_PROFILE.name}
                </span>
                <span className="text-xs text-[#F2C27D]">
                  Store &amp; Dispatch Portal · Sonac Street
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#FAF8F4]/80">
              Authorized staff access for managing online supermarket baskets,
              Kumba same-day riders, and event catering quote inquiries.
            </p>
          </div>

          <form onSubmit={handleUnlockSubmit} className="p-7">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#D5E2DA] bg-[#EEF4F0] px-3.5 py-2.5 text-xs">
              <span className="font-medium text-[#1B4332]">
                Demo Store PIN:{' '}
                <strong className="font-mono text-sm">
                  {BUSINESS_PROFILE.demoAdminPin}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setPinInput(BUSINESS_PROFILE.demoAdminPin)}
                className="rounded-lg bg-white px-2.5 py-1 font-semibold text-[#1B4332] ring-1 ring-[#D5E2DA] hover:bg-[#1B4332] hover:text-white"
              >
                Use Demo PIN
              </button>
            </div>

            <div className="mt-5">
              <label
                htmlFor="store-pin"
                className="block text-xs font-bold tracking-wider text-[#57534E] uppercase"
              >
                Enter Store Portal PIN
              </label>
              <div className="relative mt-2">
                <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  id="store-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-xl border border-stone-300 bg-[#FAF8F4] py-3 pr-4 pl-10 font-mono text-lg tracking-[0.35em] text-[#1C1B19] focus:border-[#1B4332] focus:bg-white focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                />
              </div>
            </div>

            {authError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading || pinInput.trim().length < 4}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#122E22] disabled:opacity-50"
            >
              {authLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4 text-[#E9A95C]" />
                  Unlock Store Portal
                </>
              )}
            </button>

            <div className="mt-5 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1B4332]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Return to Ngassa Supermarket Storefront
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Unlocked Store & Dispatch Dashboard
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1B19]">
      {/* Portal Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#D5E2DA] bg-[#122E22] text-[#FAF8F4]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandMark className="h-9 w-9 ring-1 ring-white/20" />
            <div>
              <h1 className="font-editorial text-lg font-semibold leading-tight text-white">
                {BUSINESS_PROFILE.name} · Dispatch Portal
              </h1>
              <p className="text-[11px] text-[#F2C27D]">
                Sonac Street, Kumba · Live Orders &amp; Catering Inbox
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => loadDashboard(activePin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
              />
              Refresh
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Storefront
            </Link>

            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPinInput('');
                setOrders([]);
                setInquiries([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C87D2F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#b56f26]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Status Toast Banner */}
        {bannerMsg && (
          <div
            role="status"
            className={`mb-6 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${
              bannerMsg.type === 'success'
                ? 'border-emerald-200 bg-[#EEF4F0] text-[#1B4332]'
                : 'border-rose-200 bg-rose-50 text-rose-800'
            }`}
          >
            <span className="flex items-center gap-2">
              {bannerMsg.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <AlertCircle className="h-4 w-4" />
              )}
              {bannerMsg.text}
            </span>
            <button
              type="button"
              onClick={() => setBannerMsg(null)}
              className="text-xs font-bold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 4 KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#D5E2DA] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                Total Orders
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4F0] text-[#1B4332]">
                <ShoppingBag className="h-4 w-4" />
              </div>
            </div>
            <p className="font-editorial mt-3 text-3xl font-bold text-[#1C1B19]">
              {kpis.totalOrders}
            </p>
            <p className="mt-1 text-xs font-medium text-[#1B4332]">
              {kpis.activeCount} active in dispatch queue
            </p>
          </div>

          <div className="rounded-2xl border border-[#D5E2DA] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                Order Volume
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF4E7] text-[#C87D2F]">
                <Wallet className="h-4 w-4" />
              </div>
            </div>
            <p className="font-editorial mt-3 text-3xl font-bold text-[#1B4332]">
              {formatXaf(kpis.grossValueXaf)}
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Excludes cancelled orders
            </p>
          </div>

          <div className="rounded-2xl border border-[#D5E2DA] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                Delivery vs Pickup
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4F0] text-[#1B4332]">
                <Truck className="h-4 w-4" />
              </div>
            </div>
            <p className="font-editorial mt-3 text-3xl font-bold text-[#1C1B19]">
              {kpis.deliveryCount}{' '}
              <span className="text-lg font-normal text-stone-400">/</span>{' '}
              {kpis.pickupCount}
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Kumba rider deliveries vs Sonac pickup
            </p>
          </div>

          <div className="rounded-2xl border border-[#D5E2DA] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                Catering Inquiries
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF4E7] text-[#C87D2F]">
                <Inbox className="h-4 w-4" />
              </div>
            </div>
            <p className="font-editorial mt-3 text-3xl font-bold text-[#1C1B19]">
              {kpis.totalInquiries}
            </p>
            <p className="mt-1 text-xs font-medium text-[#C87D2F]">
              {kpis.newInquiriesCount} awaiting first reply
            </p>
          </div>
        </section>

        {/* Primary Workspace Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D5E2DA] pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTab === 'orders'
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'border border-[#D5E2DA] bg-white text-[#1C1B19] hover:border-[#1B4332]'
              }`}
            >
              <Package className="h-4 w-4" />
              Orders Dispatch ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('inquiries')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTab === 'inquiries'
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'border border-[#D5E2DA] bg-white text-[#1C1B19] hover:border-[#1B4332]'
              }`}
            >
              <Inbox className="h-4 w-4" />
              Catering Inbox ({inquiries.length})
            </button>
          </div>

          {activeTab === 'orders' && (
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search code, customer, zone..."
                className="w-full rounded-full border border-[#D5E2DA] bg-white py-2 pr-4 pl-10 text-xs text-[#1C1B19] focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <section className="mt-6">
            {/* Status Filter Chips */}
            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.map((f) => {
                const count =
                  f.value === 'all'
                    ? orders.length
                    : orders.filter((o) => o.status === f.value).length;
                const active = statusFilter === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => setStatusFilter(f.value)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#C87D2F] text-white'
                        : 'border border-[#D5E2DA] bg-white text-[#57534E] hover:border-[#1B4332] hover:text-[#1B4332]'
                    }`}
                  >
                    {f.label} ({count})
                  </button>
                );
              })}
            </div>

            {filteredOrders.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-[#D5E2DA] bg-white p-12 text-center">
                <p className="font-editorial text-xl font-semibold text-[#1C1B19]">
                  No orders in this view
                </p>
                <p className="mt-1 text-sm text-[#57534E]">
                  Try selecting &ldquo;All Orders&rdquo; or refreshing the live
                  dispatch feed.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {filteredOrders.map((order) => {
                  const statusKey = (order.status || 'pending') as OrderStatus;
                  const meta =
                    ORDER_STATUS_META[statusKey] ?? ORDER_STATUS_META.pending;
                  const busy = actionBusyId === `order:${order.id}`;
                  const items = Array.isArray(order.items) ? order.items : [];

                  return (
                    <article
                      key={order.id}
                      className="overflow-hidden rounded-2xl border border-[#D5E2DA] bg-white shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 bg-[#FAF8F4] px-5 py-3.5">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-base font-bold text-[#1B4332]">
                            {order.booking_code}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                          >
                            {meta.shortLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#57534E] ring-1 ring-stone-200">
                            {order.fulfillment_type === 'pickup' ? (
                              <>
                                <Store className="h-3 w-3 text-[#1B4332]" />
                                Store Pickup
                              </>
                            ) : (
                              <>
                                <Truck className="h-3 w-3 text-[#C87D2F]" />
                                Same-Day Delivery
                              </>
                            )}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-stone-500">
                          {formatShortDate(order.created_at)}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-12">
                        {/* Customer & Kumba Address */}
                        <div className="lg:col-span-4">
                          <p className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                            Customer &amp; Kumba Address
                          </p>
                          <p className="mt-1 text-base font-bold text-[#1C1B19]">
                            {order.customer_name}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                            <a
                              href={`tel:${order.customer_phone}`}
                              className="inline-flex items-center gap-1 font-semibold text-[#1B4332] hover:underline"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              {order.customer_phone}
                            </a>
                            <a
                              href={buildPhoneWhatsApp(order.customer_phone)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[#EEF4F0] px-2.5 py-0.5 font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-white"
                            >
                              <MessageCircle className="h-3 w-3" />
                              WhatsApp
                            </a>
                          </div>

                          <div className="mt-3 flex items-start gap-1.5 text-xs text-[#57534E]">
                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C87D2F]" />
                            <div>
                              <p className="font-semibold text-[#1C1B19]">
                                {order.delivery_area || 'Sonac Street, Kumba'}
                              </p>
                              {order.delivery_address && (
                                <p className="mt-0.5">{order.delivery_address}</p>
                              )}
                            </div>
                          </div>

                          {order.notes && (
                            <p className="mt-2.5 rounded-xl bg-[#FDF4E7] px-3 py-2 text-xs text-[#8A4F14]">
                              <strong>Note:</strong> {order.notes}
                            </p>
                          )}
                        </div>

                        {/* Itemized Basket */}
                        <div className="lg:col-span-5">
                          <p className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                            Itemized Basket
                          </p>
                          {items.length > 0 ? (
                            <ul className="mt-1.5 space-y-1.5 text-xs text-[#1C1B19]">
                              {items.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex justify-between gap-2 border-b border-stone-100 pb-1 last:border-0"
                                >
                                  <span>
                                    <strong className="text-[#1B4332]">
                                      {item.qty}×
                                    </strong>{' '}
                                    {item.name}
                                  </span>
                                  <span className="shrink-0 font-semibold">
                                    {formatXaf(item.price_xaf * item.qty)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-1.5 text-xs text-stone-500">
                              No itemized list attached.
                            </p>
                          )}
                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAF8F4] px-3 py-2 text-xs">
                            <span className="text-[#57534E]">
                              Sub: {formatXaf(Number(order.subtotal_xaf) || 0)}{' '}
                              · Fee:{' '}
                              {formatXaf(Number(order.delivery_fee_xaf) || 0)}
                            </span>
                            <span className="text-sm font-bold text-[#1B4332]">
                              Total: {formatXaf(Number(order.total_xaf) || 0)}
                            </span>
                          </div>
                        </div>

                        {/* 1-Click Workflow Actions */}
                        <div className="flex flex-col justify-between lg:col-span-3">
                          <div>
                            <p className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                              Dispatch Workflow
                            </p>
                            <div className="mt-2 grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                disabled={busy || order.status === 'packing'}
                                onClick={() =>
                                  handleUpdateStatus('order', order.id, 'packing')
                                }
                                className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-900 transition-colors hover:bg-sky-600 hover:text-white disabled:opacity-40"
                              >
                                Packing
                              </button>
                              <button
                                type="button"
                                disabled={
                                  busy || order.status === 'out_for_delivery'
                                }
                                onClick={() =>
                                  handleUpdateStatus(
                                    'order',
                                    order.id,
                                    'out_for_delivery'
                                  )
                                }
                                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 transition-colors hover:bg-emerald-600 hover:text-white disabled:opacity-40"
                              >
                                Out for Delivery
                              </button>
                              <button
                                type="button"
                                disabled={busy || order.status === 'delivered'}
                                onClick={() =>
                                  handleUpdateStatus(
                                    'order',
                                    order.id,
                                    'delivered'
                                  )
                                }
                                className="rounded-xl bg-[#1B4332] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#122E22] disabled:opacity-40"
                              >
                                Delivered
                              </button>
                              <button
                                type="button"
                                disabled={busy || order.status === 'cancelled'}
                                onClick={() =>
                                  handleUpdateStatus(
                                    'order',
                                    order.id,
                                    'cancelled'
                                  )
                                }
                                className="inline-flex items-center justify-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 transition-colors hover:bg-rose-600 hover:text-white disabled:opacity-40"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                Cancel
                              </button>
                            </div>
                          </div>
                          {busy && (
                            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332]">
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              Saving status...
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === 'inquiries' && (
          <section className="mt-6">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D5E2DA] bg-white p-12 text-center">
                <p className="font-editorial text-xl font-semibold text-[#1C1B19]">
                  No catering inquiries yet
                </p>
                <p className="mt-1 text-sm text-[#57534E]">
                  Custom event catering requests submitted from the homepage
                  will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => {
                  const statusKey = (inq.status || 'new') as InquiryStatus;
                  const meta =
                    INQUIRY_STATUS_META[statusKey] ?? INQUIRY_STATUS_META.new;
                  const busy = actionBusyId === `inquiry:${inq.id}`;

                  return (
                    <article
                      key={inq.id}
                      className="rounded-2xl border border-[#D5E2DA] bg-white p-5 shadow-xs"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                            >
                              {meta.label}
                            </span>
                            <span className="text-xs text-stone-500">
                              {formatShortDate(inq.created_at)}
                            </span>
                          </div>
                          <h3 className="font-editorial mt-2 text-lg font-semibold text-[#1C1B19]">
                            {inq.subject || 'Event Catering Inquiry'}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#57534E]">
                            From <strong>{inq.sender_name}</strong> ·{' '}
                            <a
                              href={`tel:${inq.sender_phone}`}
                              className="text-[#1B4332] hover:underline"
                            >
                              {inq.sender_phone}
                            </a>
                            {inq.sender_email ? ` · ${inq.sender_email}` : ''}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={buildPhoneWhatsApp(inq.sender_phone)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-xl bg-[#EEF4F0] px-3 py-2 text-xs font-bold text-[#1B4332] hover:bg-[#1B4332] hover:text-white"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                          <button
                            type="button"
                            disabled={busy || inq.status === 'contacted'}
                            onClick={() =>
                              handleUpdateStatus('inquiry', inq.id, 'contacted')
                            }
                            className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-900 hover:bg-sky-600 hover:text-white disabled:opacity-40"
                          >
                            Mark Contacted
                          </button>
                          <button
                            type="button"
                            disabled={busy || inq.status === 'resolved'}
                            onClick={() =>
                              handleUpdateStatus('inquiry', inq.id, 'resolved')
                            }
                            className="rounded-xl bg-[#1B4332] px-3 py-2 text-xs font-bold text-white hover:bg-[#122E22] disabled:opacity-40"
                          >
                            Resolve
                          </button>
                        </div>
                      </div>

                      <p className="mt-3 rounded-xl bg-[#FAF8F4] p-3.5 text-sm leading-relaxed text-[#1C1B19] ring-1 ring-stone-200/70">
                        {inq.message}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
