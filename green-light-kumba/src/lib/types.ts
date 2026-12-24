export interface StudioRecordItem {
  id?: string;
  business_slug?: string;
  booking_code: string;
  record_kind: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  end_date?: string | null;
  quantity_or_guests?: number | null;
  total_xaf?: number | null;
  metadata?: {
    division?: string;
    [key: string]: unknown;
  } | null;
  notes?: string | null;
  status: string;
  created_at?: string | null;
}

export interface BusinessInquiryItem {
  id: string;
  business_slug?: string;
  customer_name?: string | null;
  full_name?: string | null;
  name?: string | null;
  customer_phone?: string | null;
  phone?: string | null;
  customer_email?: string | null;
  email?: string | null;
  subject?: string | null;
  message: string;
  status: string;
  created_at?: string | null;
}

export interface AdminDashboardStats {
  totalRecords: number;
  pendingCount: number;
  activeCount: number;
  completedCount: number;
  pipelineXaf: number;
  totalInquiries: number;
  newInquiriesCount: number;
}
