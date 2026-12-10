"use client";

import { useSearchParams } from "next/navigation";
import BookingForm from "@/components/booking/BookingForm";
import type { LocationOption } from "@/data/location-options";

export default function BookingPrefill({ locations }: { locations: LocationOption[] }) {
  const params = useSearchParams();
  return (
    <BookingForm
      locations={locations}
      initial={{
        vehicle: params.get("vehicle") || undefined,
        pickup: "Ludhiana",
        drop: params.get("route") || undefined,
        tripType: params.get("tripType") || undefined,
      }}
    />
  );
}
