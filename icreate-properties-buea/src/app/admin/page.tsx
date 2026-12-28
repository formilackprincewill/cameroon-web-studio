import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | iCreate Properties & Car Rentals — Buea",
  description:
    "PIN-protected staff portal for managing Buea property viewings, executive car rentals, and landlord inquiries.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
