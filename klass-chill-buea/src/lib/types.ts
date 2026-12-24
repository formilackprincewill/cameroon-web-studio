export type RecordKind = "table" | "order";

export interface OrderLineItem {
  id: string;
  name: string;
  qty: number;
  price_xaf: number;
}

export interface StudioRecord {
  id?: string;
  business_slug: string;
  booking_code: string;
  record_kind: RecordKind | string;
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
  status: string;
  created_at?: string;
  updated_at?: string;
}

export interface BusinessInquiry {
  id: string;
  business_slug: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export interface AdminDashboardData {
  records: StudioRecord[];
  inquiries: BusinessInquiry[];
  summary?: {
    total_records?: number;
    pending_records?: number;
    total_revenue_xaf?: number;
    open_inquiries?: number;
  };
}
