export interface RecordMetadata {
  department?: string;
  insurance?: string;
  urgent?: boolean;
  preferred_language?: "fr" | "en";
  [key: string]: unknown;
}

export interface StudioRecord {
  id?: string;
  business_slug?: string;
  booking_code: string;
  record_kind?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  end_date?: string | null;
  quantity_or_guests?: number;
  total_xaf: number;
  metadata?: RecordMetadata | null;
  notes?: string | null;
  status: string;
  created_at?: string;
}

export interface BusinessInquiry {
  id: string;
  business_slug?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  subject: string;
  message: string;
  status: string;
  created_at?: string;
}

export interface AdminDashboardPayload {
  records: StudioRecord[];
  inquiries: BusinessInquiry[];
}
