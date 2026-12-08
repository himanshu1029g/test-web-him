import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import FareEstimator from "@/components/fare/FareEstimator";

export const metadata: Metadata = { title: "Fare Estimator", description: "Get an indicative Ludhiana taxi fare based on route, vehicle and one-way or round-trip distance.", alternates: { canonical: "/fare-estimator/" } };

export default function FareEstimatorPage() {
  return (
    <>
      <PageHero eyebrow="Fare estimator" title="A quick idea before we confirm" description="Choose a route and vehicle to see a placeholder estimate. The final fare is confirmed on WhatsApp." />
      <section className="section-pad"><div className="container-page"><FareEstimator /></div></section>
    </>
  );
}
