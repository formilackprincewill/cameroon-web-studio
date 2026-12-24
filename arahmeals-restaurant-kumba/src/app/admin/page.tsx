import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Kitchen & Delivery Portal · Arahmeals Restaurant Kumba",
  description:
    "PIN-protected kitchen operations, Kumba delivery dispatch, and event catering inbox for Arahmeals Restaurant.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
