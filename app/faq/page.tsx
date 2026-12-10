import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = { title: "Frequently Asked Questions", description: "Answers about Ludhiana taxi bookings, airport pickups, luggage, payment, tolls, cancellations and rentals.", alternates: { canonical: "/faq/" } };

export default function FaqPage() {
  const schema = { "@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map((faq)=>({"@type":"Question","name":faq.question,"acceptedAnswer":{"@type":"Answer","text":faq.answer}})) };
  return (
    <>
      <JsonLd data={schema}/>
      <PageHero eyebrow="FAQ" title="Clear answers before the ride" description="A few practical details about booking, vehicles and what to expect." />
      <section className="section-pad"><div className="container-page max-w-[860px]"><div className="divide-y divide-line rounded-2xl border border-line bg-surface px-5">{faqs.map((faq)=><details key={faq.question} className="group py-5"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display font-extrabold">{faq.question}<span className="text-mustard transition group-open:rotate-45">+</span></summary><p className="max-w-3xl pb-2 pr-8 text-sm leading-7 text-ink/65">{faq.answer}</p></details>)}</div></div></section>
    </>
  );
}
