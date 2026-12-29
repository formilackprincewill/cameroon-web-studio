import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Staff | The Seven Restaurant & Lounge",
  description:
    "Administration des réservations de tables, carrés VIP et demandes privées pour The Seven Restaurant & Lounge à Bonamoussadi, Douala.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
