"use client";

import { useMemo, useState } from "react";
import { fleet } from "@/data/fleet";
import { fareMatrix, routeDistances } from "@/data/fares";
import { openWhatsApp } from "@/lib/whatsapp";

export default function FareEstimator() {
  const [tripType, setTripType] = useState<"Local" | "Outstation" | "Airport">("Outstation");
  const [route, setRoute] = useState("Chandigarh");
  const [customKm, setCustomKm] = useState("");
  const [vehicle, setVehicle] = useState("Sedan");
  const [roundTrip, setRoundTrip] = useState(false);

  const distance = customKm ? Math.max(1, Number(customKm) || 0) : routeDistances[route];
  const estimate = useMemo(() => {
    const rate = fareMatrix[vehicle]?.[tripType] || fareMatrix.Sedan.Outstation;
    const effectiveDistance = roundTrip ? distance * 2 : distance;
    return { base: rate.base, perKm: rate.perKm, distance: effectiveDistance, total: rate.base + effectiveDistance * rate.perKm, waiting: rate.waiting };
  }, [vehicle, tripType, distance, roundTrip]);

  function sendQuote() {
    const message = `Hello Sakshi Taxi Service, I want an exact fare quote.

Trip type: ${tripType}
Route: ${customKm ? `${customKm} km custom route` : route}
Vehicle: ${vehicle}
Journey: ${roundTrip ? "Round trip (2x distance)" : "One way"}
Distance used: ${estimate.distance} km
Indicative estimate: ₹${estimate.total.toLocaleString("en-IN")}

Please confirm the final quote.`;
    openWhatsApp(message);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="card p-5 md:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <div><label className="field-label" htmlFor="trip">Trip type</label><select id="trip" className="field" value={tripType} onChange={(e) => setTripType(e.target.value as typeof tripType)}><option>Local</option><option>Outstation</option><option>Airport</option></select></div>
          <div><label className="field-label" htmlFor="vehicle">Vehicle</label><select id="vehicle" className="field" value={vehicle} onChange={(e) => setVehicle(e.target.value)}>{Object.keys(fareMatrix).map((name) => <option key={name}>{name}</option>)}</select></div>
          <div><label className="field-label" htmlFor="route">Known route</label><select id="route" className="field" value={route} onChange={(e) => { setRoute(e.target.value); setCustomKm(""); }}>{Object.keys(routeDistances).map((name) => <option key={name}>{name}</option>)}</select></div>
          <div><label className="field-label" htmlFor="km">Or enter custom km</label><input id="km" type="number" min="1" className="field" value={customKm} onChange={(e) => setCustomKm(e.target.value)} placeholder="e.g. 120" /></div>
          <fieldset className="sm:col-span-2"><legend className="field-label">Journey</legend><div className="grid grid-cols-2 gap-2 rounded-xl bg-cream p-1">{[false, true].map((isRound) => <button key={String(isRound)} type="button" onClick={() => setRoundTrip(isRound)} aria-pressed={roundTrip === isRound} className={`min-h-11 rounded-lg text-sm font-extrabold ${roundTrip === isRound ? "bg-road text-white" : "text-ink"}`}>{isRound ? "Round trip" : "One way"}</button>)}</div></fieldset>
        </div>
      </div>
      <aside className="card overflow-hidden" aria-live="polite">
        <div className="bg-road p-6 text-white"><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-saffron">Indicative estimate</p><p className="mt-2 font-display text-4xl font-extrabold">₹{estimate.total.toLocaleString("en-IN")}</p></div>
        <div className="grid gap-3 p-6 text-sm"><div className="flex justify-between"><span className="text-ink/60">Base fare</span><strong>₹{estimate.base}</strong></div><div className="flex justify-between"><span className="text-ink/60">Distance used</span><strong>{estimate.distance} km</strong></div><div className="flex justify-between"><span className="text-ink/60">Per km</span><strong>₹{estimate.perKm}</strong></div><div className="flex justify-between border-t border-line pt-3"><span className="text-ink/60">Waiting charge</span><strong>₹{estimate.waiting}/min</strong></div></div>
        <div className="px-6 pb-6"><button type="button" onClick={sendQuote} className="btn-primary w-full">Get exact quote on WhatsApp</button><p className="mt-3 text-xs leading-5 text-ink/55">Indicative fare. Tolls, parking and night charges may extra. Final quote on WhatsApp.</p></div>
      </aside>
    </div>
  );
}
