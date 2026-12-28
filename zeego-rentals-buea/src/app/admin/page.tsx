import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Dispatch Portal | ZeeGo Transport & Rentals",
  description:
    "PIN-protected dispatch dashboard for ZeeGo Transport & Rentals in Buea.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
