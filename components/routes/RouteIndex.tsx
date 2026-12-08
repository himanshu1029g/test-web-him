"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { routes } from "@/data/routes";

export default function RouteIndex() {
  const [query, setQuery] = useState("");
  const filtered = routes.filter((route) => `${route.origin} ${route.destination}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <label className="field-label" htmlFor="route-search">Search destination</label>
      <div className="relative"><Search size={18} className="absolute left-4 top-4 text-ink/40"/><input id="route-search" className="field pl-11" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try Chandigarh or Airport"/></div>
      {filtered.length ? <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((route)=><Link key={route.slug} href={`/routes/${route.slug}`} className="card flex min-h-28 items-center justify-between p-5 transition hover:-translate-y-1 hover:shadow-lift"><div><p className="text-xs text-ink/50">{route.origin} →</p><h2 className="mt-1 font-display text-lg font-extrabold">{route.destination}</h2><p className="mt-2 text-xs font-bold text-leaf">{route.distance} km • {route.time}</p></div><ArrowRight size={18}/></Link>)}</div> : <div className="mt-6 rounded-2xl border border-dashed border-line p-8 text-center"><p className="font-bold">No route found</p><button type="button" onClick={() => setQuery("")} className="btn-secondary mt-4">Clear search</button></div>}
    </div>
  );
}
