export type BookingStatus =
  | "pending"
  | "confirmed"
  | "checked_in"
  | "completed"
  | "cancelled";

export type InquiryStatus = "new" | "replied" | "archived";

export interface HotelBookingRecord {
  id?: string;
  booking_code: string;
  guest_name: string;
  guest_phone?: string;
  guest_email?: string | null;
  room_type: string;
  nightly_rate_xaf?: number;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  total_xaf: number;
  special_requests?: string | null;
  status: BookingStatus;
  created_at?: string;
}

export interface BusinessInquiryRecord {
  id: string;
  business_slug?: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: InquiryStatus;
  created_at?: string;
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
  bookings?: HotelBookingRecord[];
  inquiries?: BusinessInquiryRecord[];
  stats?: AdminDashboardStats;
}
