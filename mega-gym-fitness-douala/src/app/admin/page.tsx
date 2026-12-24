import type { Metadata } from "next";
import { AdminClient } from "@/components/AdminClient";

export const metadata: Metadata = {
  title: "Espace Direction | Mega Gym Fitness Douala",
  description:
    "Portail sécurisé de gestion des inscriptions, abonnements Technogym & Hammams et demandes corporate de Mega Gym Fitness.",
};

export default function AdminPage() {
  return <AdminClient />;
}
