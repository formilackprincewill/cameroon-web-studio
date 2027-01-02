export type RecordStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type InquiryStatus = "new" | "replied" | "archived";

export interface RoomCategory {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  priceXaf: number;
  maxGuests: number;
  sizeSqm: string;
  bedType: string;
  image: string;
  description: string;
  amenities: string[];
}

export interface StudioRecord {
  id?: string;
  business_slug: string;
  booking_code: string;
  record_kind: "booking" | string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date: string;
  scheduled_time?: string | null;
  end_date?: string | null;
  quantity_or_guests: number;
  total_xaf: number;
  metadata?: Record<string, unknown> | null;
  notes?: string | null;
  status: RecordStatus | string;
  created_at?: string;
}

export interface BusinessInquiry {
  id: string;
  business_slug: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: InquiryStatus | string;
  created_at: string;
}

export interface AdminDashboardResponse {
  authorized: boolean;
  error?: string;
  business?: {
    slug: string;
    name?: string;
  };
  stats?: {
    total_records?: number;
    pending_records?: number;
    confirmed_records?: number;
    total_inquiries?: number;
    new_inquiries?: number;
    revenue_xaf?: number;
  };
  records?: StudioRecord[];
  inquiries?: BusinessInquiry[];
}
