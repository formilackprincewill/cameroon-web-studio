import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Owner Portal | Rovie Estates Apart Hotel — Buea",
  description:
    "PIN-protected apart-hotel operations dashboard for Rovie Estates in Molyko, Buea.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
