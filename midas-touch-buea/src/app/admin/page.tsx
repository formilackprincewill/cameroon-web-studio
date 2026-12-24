import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Optic Center Admin Portal | Midas Touch Optic Center — Buea",
  description:
    "Staff management portal for Midas Touch Optic Center appointments, eyewear orders, and patient inquiries.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
