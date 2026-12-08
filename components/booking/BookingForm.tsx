"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { fleet } from "@/data/fleet";
import { buildBookingMessage, openWhatsApp } from "@/lib/whatsapp";

type Props = { compact?: boolean; initial?: Partial<Record<"vehicle" | "pickup" | "drop" | "tripType", string>> };

export default function BookingForm({ compact = false, initial = {} }: Props) {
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

  const tripTypes = ["One-way", "Airport", "Local", "Round trip"];

  return (
    <form onSubmit={submit} className={compact ? "grid gap-3" : "grid gap-4 md:grid-cols-2"} noValidate>
      {compact && (
        <fieldset className="sm:contents">
          <legend className="field-label">Trip type</legend>
          <div className="grid grid-cols-4 gap-1 rounded-xl bg-cream p-1">
            {tripTypes.map((type) => (
              <button type="button" key={type} onClick={() => update("tripType", type)} className={`min-h-11 rounded-lg px-1 text-xs font-extrabold transition ${values.tripType === type ? "bg-road text-white" : "text-ink"}`} aria-pressed={values.tripType === type}>{type}</button>
            ))}
          </div>
        </fieldset>
      )}
      <div>
        <label className="field-label" htmlFor={`${compact ? "q-" : ""}pickup`}>Pickup location</label>
        <input id={`${compact ? "q-" : ""}pickup`} className="field" value={values.pickup} onChange={(e) => update("pickup", e.target.value)} placeholder="Area or landmark" aria-describedby={errors.pickup ? "pickup-error" : undefined} />
        {errors.pickup && <p id="pickup-error" className="mt-1 text-xs font-bold text-red-700">{errors.pickup}</p>}
      </div>
      <div>
        <label className="field-label" htmlFor={`${compact ? "q-" : ""}drop`}>Drop location</label>
        <input id={`${compact ? "q-" : ""}drop`} className="field" value={values.drop} onChange={(e) => update("drop", e.target.value)} placeholder="City or airport" aria-describedby={errors.drop ? "drop-error" : undefined} />
        {errors.drop && <p id="drop-error" className="mt-1 text-xs font-bold text-red-700">{errors.drop}</p>}
      </div>
      <div>
        <label className="field-label" htmlFor={`${compact ? "q-" : ""}date`}>Travel date</label>
        <input id={`${compact ? "q-" : ""}date`} type="date" min={new Date().toISOString().slice(0, 10)} className="field" value={values.date} onChange={(e) => update("date", e.target.value)} />
        {errors.date && <p className="mt-1 text-xs font-bold text-red-700">{errors.date}</p>}
      </div>
      <div>
        <label className="field-label" htmlFor={`${compact ? "q-" : ""}vehicle`}>Vehicle</label>
        <select id={`${compact ? "q-" : ""}vehicle`} className="field" value={values.vehicle} onChange={(e) => update("vehicle", e.target.value)}>
          {fleet.map((item) => <option key={item.slug} value={item.name + (item.category.includes("seater") ? ` (${item.category})` : "")}>{item.name}{item.category.includes("seater") ? ` - ${item.category}` : ""}</option>)}
        </select>
      </div>
      {!compact && (
        <>
          <div><label className="field-label" htmlFor="name">Full name</label><input id="name" className="field" value={values.name} onChange={(e) => update("name", e.target.value)} />{errors.name && <p className="mt-1 text-xs font-bold text-red-700">{errors.name}</p>}</div>
          <div><label className="field-label" htmlFor="phone">Phone number</label><input id="phone" inputMode="numeric" maxLength={10} className="field" value={values.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, ""))} />{errors.phone && <p className="mt-1 text-xs font-bold text-red-700">{errors.phone}</p>}</div>
          <div><label className="field-label" htmlFor="tripType">Trip type</label><select id="tripType" className="field" value={values.tripType} onChange={(e) => update("tripType", e.target.value)}>{["One-way","Airport","Local","Round trip"].map((x) => <option key={x}>{x}</option>)}</select></div>
          <div><label className="field-label" htmlFor="time">Pickup time</label><input id="time" type="time" className="field" value={values.time} onChange={(e) => update("time", e.target.value)} /></div>
          <div><label className="field-label" htmlFor="passengers">Passengers</label><select id="passengers" className="field" value={values.passengers} onChange={(e) => update("passengers", e.target.value)}>{Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}<option>12+</option></select></div>
          <div className="md:col-span-2"><label className="field-label" htmlFor="notes">Notes (optional)</label><textarea id="notes" className="field min-h-24 resize-y py-3" value={values.notes} onChange={(e) => update("notes", e.target.value)} /></div>
        </>
      )}
      {compact && (
        <div>
          <button type="button" onClick={() => setDetails(!details)} className="flex min-h-11 items-center gap-2 text-sm font-extrabold" aria-expanded={details}>
            Add details <ChevronDown size={16} className={`transition ${details ? "rotate-180" : ""}`} />
          </button>
          {details && (
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div><label className="field-label" htmlFor="q-time">Pickup time</label><input id="q-time" type="time" className="field" value={values.time} onChange={(e) => update("time", e.target.value)} /></div>
              <div><label className="field-label" htmlFor="q-passengers">Passengers</label><select id="q-passengers" className="field" value={values.passengers} onChange={(e) => update("passengers", e.target.value)}>{Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}<option>12+</option></select></div>
              <div className="col-span-2"><label className="field-label" htmlFor="q-name">Name (optional)</label><input id="q-name" className="field" value={values.name} onChange={(e) => update("name", e.target.value)} /></div>
            </div>
          )}
        </div>
      )}
      <button type="submit" className={`btn-primary ${compact ? "w-full" : "md:col-span-2 md:w-fit"}`}>Send booking to WhatsApp</button>
      <p className={compact ? "text-xs leading-5 text-ink/60" : "text-xs leading-5 text-ink/60 md:col-span-2"}>WhatsApp will open with your message ready. Just tap Send.</p>
    </form>
  );
}
