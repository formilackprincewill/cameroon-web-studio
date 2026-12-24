import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Restaurant Portal | Garden Park Restaurant Kumba",
  description:
    "PIN-protected operations portal for Garden Park Restaurant in Kumba Town.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
