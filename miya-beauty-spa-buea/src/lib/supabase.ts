import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type InquiryStatus = "new" | "replied" | "archived";

export interface SpaAppointment {
  id: string;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  service_category: string;
  service_name: string;
  price_xaf: number;
  preferred_date: string;
  preferred_time: string;
  notes: string | null;
  status: AppointmentStatus;
  created_at: string;
}

export interface BusinessInquiry {
  id: string;
  business_slug: string;
  sender_name: string;
  sender_phone: string;
  sender_email: string | null;
  subject: string | null;
  message: string;
  status: InquiryStatus;
  created_at: string;
}

export interface BookingLookupResult {
  booking_code: string;
  customer_name: string;
  service_name: string;
  service_category: string;
  price_xaf: number;
  preferred_date: string;
  preferred_time: string;
  status: AppointmentStatus;
  created_at: string;
}

export interface AdminDashboardStats {
  total_revenue_xaf: number;
  pending_count: number;
  confirmed_count: number;
  total_bookings: number;
  total_inquiries: number;
}

export interface AdminDashboardResponse {
  authorized: boolean;
  error?: string;
  bookings?: SpaAppointment[];
  inquiries?: BusinessInquiry[];
  stats?: AdminDashboardStats;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function getSupabaseClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Supabase environment variables NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are not configured."
    );
  }

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
