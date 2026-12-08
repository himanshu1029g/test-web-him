import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Terms", description: "Placeholder terms for Sakshi Taxi Service taxi bookings.", alternates: { canonical: "/terms/" } };
export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal • Placeholder" title="Booking Terms" description="These terms are placeholders and should be approved by the business before launch." />
      <section className="section-pad"><div className="container-page max-w-[800px] prose prose-slate"><h2>Booking confirmation</h2><p>A booking is confirmed only after availability and the final quote are discussed through call or WhatsApp.</p><h2>Fare changes</h2><p>Tolls, parking, waiting and night charges may be extra unless already included in the confirmed quote.</p><h2>Cancellation</h2><p>Cancellation conditions, timing and refund terms must be confirmed with each booking and replaced with approved policy text here.</p></div></section>
    </>
  );
}
