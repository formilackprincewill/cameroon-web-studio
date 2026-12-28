import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Équipe — The Famous Restaurant & Lounge | Bastos",
  description:
    "Console de gestion des réservations de tables, terrasses VIP et demandes de privatisation pour The Famous Restaurant & Lounge à Bastos, Yaoundé.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
