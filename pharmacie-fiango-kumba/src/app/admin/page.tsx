import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | Pharmacie Fiango",
  description:
    "Dispensary staff portal for managing Pharmacie Fiango prescriptions, refills, pharmacist consultations, and clinic/NGO stock inquiries.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
