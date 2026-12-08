import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import RouteIndex from "@/components/routes/RouteIndex";

export const metadata: Metadata = { title: "Popular Taxi Routes", description: "Explore Ludhiana taxi routes to Chandigarh, Delhi, Amritsar, Jalandhar, Jammu and nearby airports.", alternates: { canonical: "/routes/" } };

export default function RoutesPage() {
  return (
    <>
      <PageHero eyebrow="Routes" title="Ludhiana, then anywhere" description="Browse practical taxi routes from Ludhiana. Use an airport or city route page to open the exact booking form." />
      <section className="section-pad"><div className="container-page"><RouteIndex /></div></section>
    </>
  );
}
