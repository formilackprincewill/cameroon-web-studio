import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Staff | Ndancy Hotel — Ebolowa",
  description:
    "Espace d'administration sécurisé par code PIN pour la réception et la direction de Ndancy Hotel — Ebolowa.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
