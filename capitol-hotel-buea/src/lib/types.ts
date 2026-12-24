export interface StudioRecord {
  id?: string;
  business_slug?: string;
  booking_code: string;
  record_kind: "room" | "banquet" | string;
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
  business_slug?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  sender_name?: string;
  sender_phone?: string;
  sender_email?: string | null;
  subject?: string | null;
  message: string;
  status: string;
  created_at?: string;
}

export interface AdminDashboardSummary {
  total_records: number;
  confirmed_or_active: number;
  projected_revenue_xaf: number;
  new_inquiries: number;
}

export interface AdminDashboardPayload {
  ok: true;
  records: StudioRecord[];
  inquiries: BusinessInquiry[];
  summary: AdminDashboardSummary;
}
