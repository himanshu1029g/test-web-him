import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { routes } from "@/data/routes";
import { fleet } from "@/data/fleet";
import { fareMatrix } from "@/data/fares";
import { SITE_URL } from "@/data/site";

export function generateStaticParams() { return routes.map((route) => ({ slug: route.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = routes.find((item) => item.slug === slug);
  if (!route) return {};
  return { title: route.title, description: `Book ${route.origin} to ${route.destination} taxi. Approx ${route.distance} km and ${route.time}.`, alternates: { canonical: `/routes/${route.slug}/` } };
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = routes.find((item) => item.slug === slug);
  if (!route) notFound();
  const tripType = route.destination.includes("Airport") ? "Airport" : "Outstation";
  const fareRows = fleet.filter((item) => ["Sedan","Ertiga","Innova Crysta","Tempo Traveller","Urbania"].some((name) => item.name.includes(name))).slice(0,5);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {"@type":"ListItem","position":1,"name":"Home","item":SITE_URL},
      {"@type":"ListItem","position":2,"name":"Routes","item":`${SITE_URL}/routes/`},
      {"@type":"ListItem","position":3,"name":route.title,"item":`${SITE_URL}/routes/${route.slug}/`},
    ],
  };
  return (
    <>
      <JsonLd data={breadcrumb}/>
      <PageHero eyebrow={`${route.origin} to ${route.destination}`} title={route.title} description={route.intro} action={{ label:"Book this route", href:`/book?route=${encodeURIComponent(route.destination)}&tripType=${tripType}` }} />
      <section className="section-pad"><div className="container-page grid gap-8 lg:grid-cols-[1fr_360px]"><div><p className="eyebrow">Route notes</p><h2 className="mt-2 font-display text-3xl font-extrabold">Plan the road comfortably</h2><div className="mt-6 grid gap-4 sm:grid-cols-3"><div className="card p-5"><p className="text-xs text-ink/50">Approx. distance</p><p className="mt-2 font-display text-xl font-extrabold">{route.distance} km</p></div><div className="card p-5"><p className="text-xs text-ink/50">Typical time</p><p className="mt-2 font-display text-lg font-extrabold">{route.time}</p></div><div className="card p-5"><p className="text-xs text-ink/50">Suited for</p><p className="mt-2 font-display text-sm font-extrabold">{route.suits}</p></div></div><div className="mt-8 grid gap-5 sm:grid-cols-2"><article className="rounded-2xl bg-cream p-6"><h3 className="font-display text-xl font-extrabold">Road and timing</h3><p className="mt-3 text-sm leading-7 text-ink/65">{route.roadNotes}</p></article><article className="rounded-2xl bg-road p-6 text-white"><h3 className="font-display text-xl font-extrabold">Who it suits</h3><p className="mt-3 text-sm leading-7 text-white/65">{route.suits}</p></article></div></div><aside className="card h-fit p-5"><h2 className="font-display text-xl font-extrabold">Vehicle fare guide</h2><p className="mt-1 text-xs text-ink/50">Placeholder estimates</p><div className="mt-5 divide-y divide-line">{fareRows.map((item)=>{const baseName = item.name.includes("Tempo") ? "Tempo Traveller" : item.name.includes("Urbania") ? "Urbania" : item.name; const rate = fareMatrix[baseName]?.[tripType as "Outstation"|"Airport"] || fareMatrix.Sedan.Outstation; return <div key={item.slug} className="flex items-center justify-between py-3"><span className="text-sm font-bold">{item.name}</span><span className="text-sm font-extrabold text-leaf">₹{(rate.base + route.distance * rate.perKm).toLocaleString("en-IN")}+</span></div>; })}</div><Link href={`/book?route=${encodeURIComponent(route.destination)}&tripType=${tripType}`} className="btn-primary mt-5 w-full">Send booking enquiry</Link></aside></div></section>
      <section className="pb-16"><div className="container-page"><h2 className="font-display text-2xl font-extrabold">Frequently asked</h2><div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface px-5">{route.faqs.map((faq)=><details key={faq.question} className="py-4"><summary className="min-h-11 cursor-pointer font-bold">{faq.question}</summary><p className="pb-2 text-sm leading-7 text-ink/65">{faq.answer}</p></details>)}</div></div></section>
    </>
  );
}
