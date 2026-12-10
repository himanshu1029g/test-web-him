import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import Link from "next/link";

export const metadata: Metadata = { title: "About", description: "Learn about Sakshi Taxi Service, our Ludhiana roots and practical approach to safe, comfortable taxi travel.", alternates: { canonical: "/about/" } };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our story" title="Local understanding. Clear commitments." description="Sakshi Taxi Service is a Ludhiana-based taxi service built around practical, respectful and well-planned travel." action={{ label: "Plan a booking", href: "/book/" }} />
      <section className="section-pad"><div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center"><div className="rounded-2xl bg-road p-8 text-white"><p className="text-xs font-extrabold uppercase tracking-widest text-saffron">Ludhiana roots</p><p className="mt-5 font-display text-3xl font-extrabold leading-tight">From city landmarks to highway turns, the plan starts with listening.</p></div><div><p className="eyebrow">Who we are</p><h2 className="mt-3 font-display text-3xl font-extrabold">Built for everyday and special journeys</h2><p className="mt-5 leading-7 text-ink/65">We help passengers travel across Ludhiana and Punjab for work, family, airport, wedding and group plans. The exact copy here is placeholder text and can be replaced with the founder story.</p></div></div></section>
      <section className="border-y border-line bg-cream py-12"><div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Punctuality","Pickup plans kept clear"],["Clean cars","Comfort prepared before travel"],["Honest fares","Trip details discussed early"],["Local knowledge","Road-aware Ludhiana planning"]].map(([title,text]) => <article key={title} className="rounded-2xl border border-line bg-surface p-5"><h2 className="font-display font-extrabold">{title}</h2><p className="mt-2 text-sm leading-6 text-ink/60">{text}</p></article>)}</div></section>
      <section className="section-pad"><div className="container-page text-center"><p className="eyebrow">Our driver standard</p><h2 className="mt-2 font-display text-3xl font-extrabold">Polite, route-aware and prepared</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-ink/65">Every confirmed trip should include the correct pickup plan, vehicle size and passenger details. Drivers are asked to communicate clearly and respect family and passenger needs.</p><Link href="/book" className="btn-primary mt-7">Book on WhatsApp</Link></div></section>
    </>
  );
}
