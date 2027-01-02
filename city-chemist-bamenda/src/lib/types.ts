export type CatalogCategory =
  | "All"
  | "Prescriptions"
  | "Diagnostics & Kits"
  | "Family & Wellness"
  | "Mother & Baby";

export interface WellnessCatalogItem {
  id: string;
  name: string;
  category: Exclude<CatalogCategory, "All">;
  priceXaf: number;
  badge?: string;
  leadTime: string;
  summary: string;
  includes: string[];
  prescriptionRecommended?: boolean;
}

export type StudioRecordStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "checked_in"
  | "completed"
  | "delivered"
  | "cancelled";

export type InquiryStatus =
  | "new"
  | "read"
  | "replied"
  | "resolved"
  | "archived";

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
  scheduled_time: string;
  end_date?: string | null;
  quantity_or_guests: number;
  total_xaf: number;
  metadata?: Record<string, unknown> | null;
  notes?: string | null;
  status: StudioRecordStatus;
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
  status: InquiryStatus;
  created_at?: string;
}

export interface AdminDashboardResponse {
  authorized: boolean;
  error?: string;
  records?: StudioRecord[];
  inquiries?: BusinessInquiry[];
  stats?: {
    total_records?: number;
    pending_records?: number;
    confirmed_records?: number;
    total_revenue_xaf?: number;
    total_inquiries?: number;
    new_inquiries?: number;
  };
}
