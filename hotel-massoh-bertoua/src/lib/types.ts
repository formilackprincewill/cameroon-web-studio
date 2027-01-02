export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type InquiryStatus = "new" | "replied" | "archived";

export interface RoomTier {
  id: string;
  name: string;
  subtitle: string;
  priceXaf: number;
  image: string;
  surface: string;
  bedding: string;
  maxGuests: number;
  badge?: string;
  description: string;
  amenities: string[];
}

export interface BookingMetadata {
  room_id?: string;
  room_name?: string;
  nightly_rate_xaf?: number;
  nights?: number;
  room_subtotal_xaf?: number;
  include_breakfast?: boolean;
  breakfast_subtotal_xaf?: number;
  include_meeting_room?: boolean;
  meeting_room_subtotal_xaf?: number;
  [key: string]: unknown;
}

export interface StudioRecord {
  id?: string;
  business_slug: string;
  booking_code: string;
  record_kind: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date: string;
  scheduled_time?: string | null;
  end_date?: string | null;
  quantity_or_guests: number;
  total_xaf: number;
  metadata?: BookingMetadata | null;
  notes?: string | null;
  status: BookingStatus | string;
  created_at?: string;
}

export interface BusinessInquiry {
  id?: string;
  business_slug: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: InquiryStatus | string;
  created_at?: string;
}

export interface BookingBreakdown {
  nights: number;
  room_subtotal_xaf: number;
  breakfast_subtotal_xaf: number;
  meeting_room_subtotal_xaf: number;
  total_xaf: number;
}

export interface AdminDashboardResponse {
  authorized: boolean;
  error?: string;
  business?: string;
  records?: StudioRecord[];
  inquiries?: BusinessInquiry[];
  stats?: {
    total_records?: number;
    pending_records?: number;
    confirmed_records?: number;
    total_inquiries?: number;
    new_inquiries?: number;
    total_revenue_xaf?: number;
  };
}
