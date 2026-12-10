import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { fleet } from "@/data/fleet";
import Link from "next/link";

export const metadata: Metadata = { title: "Our Fleet", description: "View sedan, MUV, SUV, Tempo Traveller and Urbania options for taxi travel from Ludhiana.", alternates: { canonical: "/fleet/" } };

export default function FleetPage() {
  return (
    <>
      <PageHero eyebrow="Fleet" title="Choose a vehicle that fits" description="Compare seating and luggage capacity. Vehicle photos and final availability can be confirmed on WhatsApp." />
      <section className="section-pad"><div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{fleet.map((item)=><article key={item.slug} className="card overflow-hidden"><div className="flex h-36 items-end justify-center bg-cream px-8 pb-6 sm:h-48"><div className="h-20 w-full rounded-[36px_36px_14px_14px] border-4 border-road/80 bg-surface shadow-card sm:h-24"/></div><div className="p-4 sm:p-5"><p className="text-xs font-extrabold uppercase tracking-wider text-leaf">{item.category}</p><h2 className="mt-1 font-display text-lg font-extrabold sm:text-xl">{item.name}</h2><p className="mt-2 hidden text-sm leading-6 text-ink/65 sm:block">{item.description}</p><dl className="mt-3 grid grid-cols-2 gap-2 text-sm sm:mt-4"><div className="rounded-lg bg-cream p-2 sm:p-3"><dt className="text-xs text-ink/50">Seats</dt><dd className="font-extrabold">{item.seats}</dd></div><div className="rounded-lg bg-cream p-2 sm:p-3"><dt className="text-xs text-ink/50">Luggage</dt><dd className="font-extrabold">{item.luggage}</dd></div></dl><Link href={`/book?vehicle=${encodeURIComponent(item.name)}&category=${encodeURIComponent(item.category)}`} className="btn-primary mt-4 w-full sm:mt-5">Book this car</Link></div></article>)}</div></section>
    </>
  );
}
