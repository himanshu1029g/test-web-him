import { WHATSAPP_INTERNATIONAL } from "@/data/site";

export function openWhatsApp(message: string) {
  const url = `https://wa.me/${WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export function buildBookingMessage(values: {
  name: string;
  phone: string;
  tripType: string;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  vehicle: string;
  passengers: string;
  notes: string;
}) {
  return `Hello Sakshi Taxi Service, I want to book a cab.

Name: ${values.name}
Phone: ${values.phone}
Trip type: ${values.tripType}
Pickup: ${values.pickup}
Drop: ${values.drop}
Date: ${values.date}
Time: ${values.time}
Vehicle: ${values.vehicle}
Passengers: ${values.passengers}
Notes: ${values.notes || "-"}`;
}
