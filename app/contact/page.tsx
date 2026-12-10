import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import BookingForm from "@/components/booking/BookingForm";
import JsonLd from "@/components/seo/JsonLd";
import { locationOptions } from "@/data/location-options";
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, SITE_NAME, WHATSAPP_INTERNATIONAL, WHATSAPP_NUMBER } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Call or WhatsApp Sakshi Taxi Service for Ludhiana taxi, airport cab and outstation booking enquiries.", alternates: { canonical: "/contact/" } };

export default function ContactPage() {
  const schema = { "@context":"https://schema.org","@type":"LocalBusiness","name":SITE_NAME,"telephone":`+91${WHATSAPP_NUMBER}`,"email":EMAIL,"address":{"@type":"PostalAddress","streetAddress":ADDRESS,"addressLocality":"Ludhiana","addressRegion":"Punjab","postalCode":"141007","addressCountry":"IN"},"openingHours":"Mo-Su 00:00-23:59" };
  return (
    <>
      <JsonLd data={schema}/>
      <PageHero eyebrow="Contact" title="Reach us for a clear booking plan" description="Call for urgent plans or send the trip details through WhatsApp." />
      <section className="section-pad"><div className="container-page grid gap-8 lg:grid-cols-[0.75fr_1.25fr]"><aside className="space-y-4"><div className="card p-5"><p className="text-xs font-extrabold uppercase text-ink/50">Call</p><a href={`tel:+91${WHATSAPP_NUMBER}`} className="mt-2 block font-display text-xl font-extrabold">{PHONE_DISPLAY}</a></div><div className="card p-5"><p className="text-xs font-extrabold uppercase text-ink/50">WhatsApp</p><a href={`https://wa.me/${WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent("Hello Sakshi Taxi Service, I want to book a cab.")}`} target="_blank" rel="noopener noreferrer" className="mt-2 block font-display text-lg font-extrabold text-leaf">Start a conversation</a></div><div className="card p-5"><p className="text-xs font-extrabold uppercase text-ink/50">Address</p><address className="mt-2 not-italic text-sm leading-6">{ADDRESS}</address></div><div className="card p-5"><p className="text-xs font-extrabold uppercase text-ink/50">Hours</p><p className="mt-2 text-sm font-bold">{HOURS}</p></div></aside><div className="card p-5 md:p-7"><h2 className="font-display text-2xl font-extrabold">Send an enquiry</h2><div className="mt-5"><BookingForm locations={locationOptions} /></div></div></div></section>
      <section className="pb-16"><div className="container-page"><iframe className="h-[360px] w-full rounded-2xl border border-line" title="Sakshi Taxi Service location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Street%20no%202%2C%20Bajra%20Colony%2C%20Rahon%20Road%2C%20Basti%20Jodhewal%2C%20Ludhiana%20141007&output=embed"/></div></section>
    </>
  );
}
