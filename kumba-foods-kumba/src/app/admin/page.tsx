import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | Kumba Foods & Services Ltd",
  description:
    "PIN-protected dispatch and wholesale inquiry portal for Kumba Foods & Services Ltd.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
