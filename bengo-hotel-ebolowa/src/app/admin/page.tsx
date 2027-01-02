import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Staff | Bengo Hotel — Ebolowa",
  description:
    "Espace d'administration et de gestion des réservations de Bengo Hotel à Ebolowa.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
