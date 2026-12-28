import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Espace Staff & Dispatch — Level Rental Cars Douala",
  description:
    "Portail interne de gestion des réservations, chauffeurs et demandes corporate pour Level Rental Cars (Bonamoussadi, Douala).",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
