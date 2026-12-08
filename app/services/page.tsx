import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { services } from "@/data/services";
import { WHATSAPP_INTERNATIONAL } from "@/data/site";

export const metadata: Metadata = { title: "Taxi Services", description: "Explore local rides, outstation taxis, airport transfers, rentals, corporate cabs and group travel in Ludhiana.", alternates: { canonical: "/services/" } };

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Taxi services" title="The right ride for the plan" description="From a quick Ludhiana pickup to a multi-day group journey, choose a service and send your details." action={{ label: "Book on WhatsApp", href: `https://wa.me/${WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent("Hello Sakshi Taxi Service, I want to book a cab.")}` }} />
      <section className="section-pad"><div className="container-page grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map((service) => { const Icon = service.icon; return <article key={service.title} className="card p-6"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-leaf"><Icon size={24}/></div><h2 className="mt-5 font-display text-xl font-extrabold">{service.title}</h2><p className="mt-2 min-h-16 text-sm leading-6 text-ink/65">{service.description}</p><a href={`https://wa.me/${WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent(`Hello Sakshi Taxi Service, I want to enquire about ${service.title}.`)}`} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-5 w-full">Book on WhatsApp</a></article>; })}</div></section>
    </>
  );
}
