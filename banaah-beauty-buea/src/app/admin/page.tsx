import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Salon Portal | Banaah Beauty Lounge",
  description:
    "PIN-protected owner and reception portal for Banaah Beauty Lounge in Molyko, Buea.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
