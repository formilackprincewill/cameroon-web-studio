import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Front-Desk & Events Portal — Eta Palace Hotel (EPH) Buea",
  description:
    "PIN-protected Front-Desk & Events Management Portal for Eta Palace Hotel (EPH) in Molyko, Buea, Cameroon.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
