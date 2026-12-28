"use client";

import { useState } from "react";
import MenuAndBookingClient from "@/components/MenuAndBookingClient";
import OrderTracker from "@/components/OrderTracker";

export default function HomeClient() {
  const [trackedCode, setTrackedCode] = useState<string>("");

  return (
    <>
      <MenuAndBookingClient onTrackCode={(code) => setTrackedCode(code)} />
      <OrderTracker initialCode={trackedCode || undefined} />
    </>
  );
}
