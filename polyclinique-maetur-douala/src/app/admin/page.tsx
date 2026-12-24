import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Secrétariat Médical (/admin) | Polyclinique du Rond-Point Maetur",
  description:
    "Portail sécurisé du secrétariat médical de la Polyclinique du Rond-Point Maetur (Bonamoussadi, Douala).",
};

export default function AdminPage() {
  return <AdminPortal />;
}
