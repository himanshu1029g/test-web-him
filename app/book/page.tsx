import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/sections/PageHero";
import BookingPrefill from "@/components/booking/BookingPrefill";
import { locationOptions } from "@/data/location-options";

export const metadata: Metadata = { title: "Book a Ride", description: "Send a taxi booking enquiry to Sakshi Taxi Service on WhatsApp with pickup, drop and vehicle details.", alternates: { canonical: "/book/" } };

export default function BookPage() {
  return (
    <>
      <PageHero eyebrow="Booking" title="Tell us about your journey" description="Complete the details below. WhatsApp will open with the message ready for you to review and send." />
      <section className="section-pad"><div className="container-page max-w-[900px]"><div className="card p-5 md:p-8"><Suspense fallback={<div className="min-h-48 animate-pulse rounded-xl bg-cream" />}><BookingPrefill locations={locationOptions} /></Suspense></div></div></section>
    </>
  );
}
