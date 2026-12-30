import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Administration Staff | Express Logement Cameroun",
  description:
    "Portail interne de gestion des réservations et demandes corporate Express Logement Cameroun à Douala.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
