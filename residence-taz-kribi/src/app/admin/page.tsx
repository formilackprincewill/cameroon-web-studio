import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Staff — Résidence Hôtelière TAZ (Mpalla, Kribi)",
  description:
    "Tableau de bord de la réception pour gérer les réservations et demandes clients de la Résidence Hôtelière TAZ.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
