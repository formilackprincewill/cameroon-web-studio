import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | Kanton Hotel (K-Town Hotel)",
  description:
    "Authorized front-desk portal for managing Kanton Hotel reservations and corporate inquiries in Central Kumba.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
