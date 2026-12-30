import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Staff | Crystal Lounge Bastos",
  description:
    "Console d'administration sécurisée pour la gestion des réservations VIP et soirées privées de Crystal Lounge Bastos.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
