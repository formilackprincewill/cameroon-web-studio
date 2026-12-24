import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Operations Portal | Green Light Enterprise — Kumba",
  description:
    "PIN-protected Agency Operations Portal for Green Light Enterprise at St. Anthony Business Center, Buea Road, Kumba.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
