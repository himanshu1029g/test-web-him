import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import { FleetPreview, FinalCta, FaqPreview, HowItWorks, ReviewsSection, RoutesSection, ServicesSection, StatsStrip, WhyUsSection } from "@/components/sections/HomeSections";
import JsonLd from "@/components/seo/JsonLd";
import Reveal from "@/components/ui/Reveal";
import { ADDRESS, PHONE_DISPLAY, SITE_NAME, SITE_URL, WHATSAPP_NUMBER } from "@/data/site";

export const metadata: Metadata = {
  title: "Taxi Service in Ludhiana",
  description: "Book local and outstation taxi in Ludhiana with 24/7 WhatsApp support, airport transfers and Tempo Traveller options.",
  alternates: { canonical: "/" },
  openGraph: { title: "Sakshi Taxi Service — Ludhiana Cab Booking", description: "Local, airport and outstation taxi rides from Ludhiana.", url: "/", siteName: SITE_NAME, type: "website" },
};

export default function HomePage() {
  const localBusiness = { "@context": "https://schema.org", "@type": "TaxiService", name: SITE_NAME, telephone: `+91${WHATSAPP_NUMBER}`, url: SITE_URL, address: { "@type": "PostalAddress", streetAddress: ADDRESS, addressLocality: "Ludhiana", addressRegion: "Punjab", postalCode: "141007", addressCountry: "IN" }, areaServed: ["Ludhiana", "Punjab"], openingHours: "Mo-Su 00:00-23:59", priceRange: "₹₹" };
  return (
    <>
      <JsonLd data={localBusiness} />
      <Hero />
      <Reveal><ServicesSection /></Reveal>
      <Reveal><WhyUsSection /></Reveal>
      <Reveal><FleetPreview /></Reveal>
      <Reveal><RoutesSection /></Reveal>
      <Reveal><HowItWorks /></Reveal>
      <Reveal><StatsStrip /></Reveal>
      <Reveal><ReviewsSection /></Reveal>
      <Reveal><FaqPreview /></Reveal>
      <Reveal><FinalCta /></Reveal>
    </>
  );
}
