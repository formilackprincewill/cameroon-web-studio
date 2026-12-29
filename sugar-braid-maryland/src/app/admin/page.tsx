import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | Sugar Braid Maryland",
  description:
    "PIN-protected staff portal for Sugar Braid Silver Spring & Bowie, MD.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
