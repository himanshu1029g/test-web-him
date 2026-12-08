"use client";

import { useSearchParams } from "next/navigation";
import BookingForm from "@/components/booking/BookingForm";

export default function BookingPrefill() {
  const params = useSearchParams();
  return (
    <BookingForm
      initial={{
        vehicle: params.get("vehicle") || undefined,
        pickup: "Ludhiana",
        drop: params.get("route") || undefined,
        tripType: params.get("tripType") || undefined,
      }}
    />
  );
}
