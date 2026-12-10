"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { fleet } from "@/data/fleet";
import type { LocationOption } from "@/data/location-options";
import { buildBookingMessage, openWhatsApp } from "@/lib/whatsapp";
import CalendarDatePicker from "@/components/booking/CalendarDatePicker";
import LocationAutocomplete from "@/components/booking/LocationAutocomplete";
import SelectMenu from "@/components/booking/SelectMenu";

type Props = {
  compact?: boolean;
  initial?: Partial<Record<"vehicle" | "pickup" | "drop" | "tripType", string>>;
  locations: LocationOption[];
};

const tripTypes = ["One-way", "Airport", "Local", "Round trip"];
const vehicleOptions = fleet.map((item) =>
  item.name + (item.category.includes("seater") ? ` (${item.category})` : ""),
);
const passengerOptions = [...Array.from({ length: 12 }, (_, index) => String(index + 1)), "12+"];

export default function BookingForm({ compact = false, initial = {}, locations }: Props) {
  const [details, setDetails] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({
    name: "", phone: "", tripType: initial.tripType || "One-way",
    pickup: initial.pickup || "", drop: initial.drop || "",
    date: "", time: "", vehicle: initial.vehicle || "Sedan", passengers: "1", notes: "",
  });

  function update(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!compact) {
      if (!values.name.trim()) next.name = "Please enter your name.";
      if (!/^[6-9]\d{9}$/.test(values.phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!values.pickup.trim()) next.pickup = "Please enter a pickup location.";
    if (!values.drop.trim()) next.drop = "Please enter a drop location.";
    if (!values.date) next.date = "Please choose a travel date.";
    else if (values.date < new Date().toISOString().slice(0, 10)) next.date = "Travel date cannot be in the past.";
    setErrors(next);
    if (Object.keys(next).length) return;
    openWhatsApp(buildBookingMessage(values));
  }

  return (
    <form onSubmit={submit} className={compact ? "grid grid-cols-2 gap-x-3 gap-y-1 sm:gap-y-2" : "grid gap-4 md:grid-cols-2"} noValidate>
      {compact && (
        <fieldset className="col-span-2 min-w-0">
          <legend className="field-label mb-1">Trip type</legend>
          <div className="grid grid-cols-4 gap-1 rounded-xl bg-warm p-1">
            {tripTypes.map((type) => (
              <button type="button" key={type} onClick={() => update("tripType", type)} className={`min-h-11 rounded-lg px-1 text-[10px] font-extrabold transition sm:text-xs ${values.tripType === type ? "bg-road text-white" : "text-ink"}`} aria-pressed={values.tripType === type}>{type}</button>
            ))}
          </div>
        </fieldset>
      )}
      <LocationAutocomplete
        id={compact ? "q-pickup" : "pickup"}
        label="Pickup"
        value={values.pickup}
        options={locations}
        placeholder="City or area"
        error={errors.pickup}
        onChange={(value) => update("pickup", value)}
      />
      <LocationAutocomplete
        id={compact ? "q-drop" : "drop"}
        label="Drop"
        value={values.drop}
        options={locations}
        placeholder="City or landmark"
        error={errors.drop}
        onChange={(value) => update("drop", value)}
      />
      <CalendarDatePicker
        id={compact ? "q-date" : "date"}
        value={values.date}
        error={errors.date}
        onChange={(value) => update("date", value)}
      />
      <SelectMenu
        id={compact ? "q-vehicle" : "vehicle"}
        label="Vehicle"
        value={values.vehicle}
        options={vehicleOptions}
        onChange={(value) => update("vehicle", value)}
      />
      {!compact && (
        <>
          <div><label className="field-label" htmlFor="name">Full name</label><input id="name" className="field" value={values.name} onChange={(e) => update("name", e.target.value)} />{errors.name && <p className="mt-1 text-xs font-bold text-red-700">{errors.name}</p>}</div>
          <div><label className="field-label" htmlFor="phone">Phone number</label><input id="phone" inputMode="numeric" maxLength={10} className="field" value={values.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, ""))} />{errors.phone && <p className="mt-1 text-xs font-bold text-red-700">{errors.phone}</p>}</div>
          <SelectMenu id="tripType" label="Trip type" value={values.tripType} options={tripTypes} onChange={(value) => update("tripType", value)} />
          <div><label className="field-label" htmlFor="time">Pickup time</label><input id="time" type="time" className="field" value={values.time} onChange={(e) => update("time", e.target.value)} /></div>
          <SelectMenu id="passengers" label="Passengers" value={values.passengers} options={passengerOptions} onChange={(value) => update("passengers", value)} />
          <div className="md:col-span-2"><label className="field-label" htmlFor="notes">Notes (optional)</label><textarea id="notes" className="field min-h-24 resize-y py-3" value={values.notes} onChange={(e) => update("notes", e.target.value)} /></div>
        </>
      )}
      {compact && (
        <div className="col-span-2">
          <button type="button" onClick={() => setDetails(!details)} className="flex min-h-11 items-center gap-2 text-xs font-extrabold" aria-expanded={details}>
            Add details <ChevronDown size={16} className={`transition ${details ? "rotate-180" : ""}`} />
          </button>
          {details && (
            <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div><label className="field-label" htmlFor="q-time">Pickup time</label><input id="q-time" type="time" className="field" value={values.time} onChange={(e) => update("time", e.target.value)} /></div>
              <SelectMenu id="q-passengers" label="Passengers" value={values.passengers} options={passengerOptions} onChange={(value) => update("passengers", value)} />
              <div className="col-span-2 sm:col-span-1"><label className="field-label" htmlFor="q-name">Name (optional)</label><input id="q-name" className="field" value={values.name} onChange={(e) => update("name", e.target.value)} /></div>
            </div>
          )}
        </div>
      )}
      <button type="submit" className={`btn-primary ${compact ? "col-span-2 w-full" : "md:col-span-2 md:w-fit"}`}>{compact ? "Book on WhatsApp" : "Send booking to WhatsApp"}</button>
      <p className={compact ? "col-span-2 text-center text-[10px] leading-4 text-ink/60" : "text-xs leading-5 text-ink/60 md:col-span-2"}>WhatsApp opens with your message ready. Just tap Send.</p>
    </form>
  );
}
