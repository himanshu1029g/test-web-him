import Link from "next/link";
import { ArrowRight, Check, MapPin, ShieldCheck, Sparkles, Clock3, Navigation, UserRoundCheck, MessageCircle, BadgeIndianRupee } from "lucide-react";
import { services } from "@/data/services";
import { fleet } from "@/data/fleet";
import { routes } from "@/data/routes";
import { reviews } from "@/data/reviews";
import { faqs } from "@/data/faqs";

export function ServicesSection() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="flex items-end justify-between gap-4"><div><p className="eyebrow">Choose your ride</p><h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">For every plan, ek simple cab</h2></div><Link href="/services" className="hidden min-h-11 items-center gap-2 font-extrabold text-leaf sm:flex">All services <ArrowRight size={17}/></Link></div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((service, index) => {
            const Icon = service.icon;
            return <article key={service.title} className={`card p-4 sm:p-5 ${index === 0 ? "lg:-translate-y-3" : ""}`}><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-leaf"><Icon size={20}/></div><h3 className="mt-3 font-display text-[15px] font-extrabold leading-5 sm:mt-5 sm:text-lg">{service.title}</h3><p className="mt-2 hidden text-sm leading-6 text-ink/65 sm:block">{service.description}</p><Link href="/services" className="mt-3 inline-flex min-h-11 items-center gap-1 text-xs font-extrabold text-leaf sm:mt-4 sm:text-sm">View <ArrowRight size={14}/></Link></article>;
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyUsSection() {
  const items = [
    ["24/7 support", "Call or WhatsApp before and during the plan.", Clock3],
    ["Clean cabs", "Comfortable interiors prepared for the journey.", Sparkles],
    ["Clear fares", "Trip details discussed before confirmation.", BadgeIndianRupee],
    ["Local knowledge", "Ludhiana routes and Punjab road sense.", Navigation],
  ] as const;
  return (
    <section className="section-pad bg-road text-white">
      <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
        <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-saffron">Why travellers choose us</p><h2 className="mt-3 font-display text-3xl font-extrabold leading-tight md:text-4xl">A straightforward ride, from first message to drop-off.</h2><p className="mt-5 leading-7 text-white/65">No confusing process. Tell us the plan, choose a suitable vehicle and receive a clear quote on WhatsApp.</p></div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
          {items.map(([title, text, Icon]) => <div key={title} className="min-h-32 bg-white/[0.04] p-4 sm:min-h-44 sm:p-6"><Icon className="text-saffron" size={22}/><h3 className="mt-3 font-display text-sm font-extrabold sm:mt-5 sm:text-lg">{title}</h3><p className="mt-2 hidden text-sm leading-6 text-white/65 sm:block">{text}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function FleetPreview() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div><p className="eyebrow">The fleet</p><h2 className="mt-2 font-display text-3xl font-extrabold md:text-4xl">Right size for your group</h2></div>
        <div className="mobile-snap mt-5 gap-3 sm:grid sm:grid-cols-3 sm:overflow-visible md:mt-8">
          {fleet.slice(1, 4).map((item, index) => <article key={item.slug} className="card overflow-hidden"><div className={`h-44 ${index === 0 ? "bg-[#E8EEE9]" : index === 1 ? "bg-[#F3ECD9]" : "bg-[#DEE7EA]"}`}><div className="flex h-full items-end justify-center pb-5"><div className="relative h-20 w-[78%] rounded-[36px_36px_14px_14px] border-4 border-road/80 bg-surface shadow-[0_14px_20px_rgba(23,33,43,.12)]"><div className="absolute inset-x-[26%] top-2 h-8 rounded-t-lg border border-road/30 bg-road/15"/><div className="absolute -bottom-3 left-5 h-7 w-7 rounded-full border-[7px] border-road bg-surface"/><div className="absolute -bottom-3 right-5 h-7 w-7 rounded-full border-[7px] border-road bg-surface"/></div></div></div><div className="p-5"><p className="text-xs font-extrabold uppercase tracking-wider text-leaf">{item.category}</p><h3 className="mt-1 font-display text-xl font-extrabold">{item.name}</h3><p className="mt-2 text-sm text-ink/60">{item.seats} seats • {item.luggage}</p><Link href={`/fleet?vehicle=${encodeURIComponent(item.name)}`} className="btn-secondary mt-5 w-full">View & book</Link></div></article>)}
        </div>
      </div>
    </section>
  );
}

export function RoutesSection() {
  const popular = routes.slice(0, 6);
  return (
    <section className="section-pad bg-cream">
      <div className="container-page"><p className="eyebrow">Popular from Ludhiana</p><h2 className="mt-2 font-display text-3xl font-extrabold md:text-4xl">Highway routes, planned simply</h2><div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">{popular.map((route) => <Link key={route.slug} href={`/routes/${route.slug}`} className="card flex min-h-20 items-center justify-between p-3 transition hover:-translate-y-1 hover:shadow-lift sm:min-h-24 sm:p-5"><div><p className="text-[10px] font-bold text-ink/50 sm:text-xs">{route.origin} →</p><h3 className="mt-1 font-display text-sm font-extrabold sm:text-lg">{route.destination}</h3><p className="mt-1 text-[10px] font-bold text-leaf sm:text-xs">{route.distance} km approx.</p></div><div className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mustard/20 sm:h-10 sm:w-10"><ArrowRight size={16}/></div></Link>)}</div><Link href="/routes" className="btn-secondary mt-5 sm:mt-6">Explore all routes</Link></div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [["Share your plan","Pickup, drop and travel date", MessageCircle],["Choose a car","Pick the right size and budget", UserRoundCheck],["Get confirmation","Final quote arrives on WhatsApp", Check],["Enjoy the ride","Meet the cab and travel comfortably", MapPin]] as const;
  return <section className="section-pad"><div className="container-page"><div className="text-center"><p className="eyebrow">Simple from the start</p><h2 className="mt-2 font-display text-3xl font-extrabold md:text-4xl">Four steps to confirm</h2></div><div className="mt-5 grid grid-cols-2 gap-2 sm:mt-9 sm:gap-4 md:grid-cols-4">{steps.map(([title,text,Icon], i)=><article key={title} className="relative min-h-36 rounded-2xl border border-line p-4 sm:min-h-44 sm:p-5"><span className="text-xs font-extrabold text-mustard sm:text-sm">0{i+1}</span><Icon className="mt-3 text-leaf sm:mt-5" size={22}/><h3 className="mt-3 text-sm font-extrabold sm:mt-4 sm:font-display sm:text-base">{title}</h3><p className="mt-1 hidden text-sm leading-6 text-ink/60 sm:block">{text}</p></article>)}</div></div></section>;
}

export function StatsStrip() {
  return <section className="border-y border-line bg-surface"><div className="container-page grid grid-cols-2 divide-x divide-line md:grid-cols-4">{[["Sample","Happy customers"],["Sample","Trips completed"],["Punjab","Cities covered"],["24/7","Booking support"]].map(([value,label]) => <div key={label} className="py-8 text-center"><p className="font-display text-2xl font-extrabold text-leaf">{value}</p><p className="mt-1 text-xs font-bold text-ink/55">{label}</p></div>)}</div></section>;
}

export function ReviewsSection() {
  return <section className="section-pad bg-surface"><div className="container-page"><div className="flex items-end justify-between"><div><p className="eyebrow">Customer notes</p><h2 className="mt-2 font-display text-3xl font-extrabold md:text-4xl">Real journeys, simple feedback</h2></div><p className="hidden text-xs font-bold text-ink/50 md:block">Sample reviews • placeholders</p></div><div className="mobile-snap mt-5 gap-3 sm:grid sm:grid-cols-3 sm:overflow-visible md:mt-8">{reviews.slice(0,3).map((review)=><article key={review.name} className="card p-5"><div className="font-extrabold text-leaf" aria-label="5 out of 5">5.0</div><p className="mt-3 min-h-20 leading-7 text-ink/75">“{review.text}”</p><div className="mt-4 border-t border-line pt-4"><h3 className="font-display text-sm font-extrabold">{review.name}</h3><p className="mt-1 text-xs text-ink/50">{review.trip}</p></div></article>)}</div></div></section>;
}

export function FaqPreview() {
  return <section className="section-pad bg-warm"><div className="container-page grid gap-8 lg:grid-cols-[0.7fr_1.3fr]"><div><p className="eyebrow">Common questions</p><h2 className="mt-2 font-display text-3xl font-extrabold">Before you book</h2><Link href="/faq" className="btn-secondary mt-6">View all FAQs</Link></div><div className="divide-y divide-line rounded-2xl border border-line bg-surface px-5">{faqs.slice(0,4).map((item)=><details key={item.question} className="group py-4"><summary className="flex min-h-11 list-none cursor-pointer items-center justify-between font-bold">{item.question}<ArrowRight size={17} className="transition group-open:rotate-90"/></summary><p className="pb-3 pr-8 text-sm leading-6 text-ink/65">{item.answer}</p></details>)}</div></div></section>;
}

export function FinalCta() {
  return <section className="bg-mustard"><div className="container-page flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-ink/60">Ready for the road?</p><h2 className="mt-2 font-display text-3xl font-extrabold text-ink">Book your cab in under a minute.</h2></div><div className="flex flex-col gap-3 sm:flex-row"><Link href="/book" className="btn-secondary">Fill booking form</Link><a href="tel:+918559018327" className="btn-primary bg-road text-white">Call now</a></div></div></section>;
}
