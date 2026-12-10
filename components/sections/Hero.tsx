import Link from "next/link";
import { Clock3, Phone, ShieldCheck, Sparkles } from "lucide-react";
import BookingForm from "@/components/booking/BookingForm";
import { locationOptions } from "@/data/location-options";

export default function Hero() {
  return (
    <section className="hero-viewport relative overflow-hidden border-b border-line/60 bg-warm">
      <div className="absolute inset-y-0 right-0 hidden w-[38%] bg-road lg:block">
        <div className="absolute left-10 top-14 h-px w-[80%] rotate-[-18deg] bg-mustard/50" />
        <div className="absolute left-28 top-32 h-px w-[70%] rotate-[-18deg] border-t border-dashed border-saffron/50" />
        <span className="hero-road-dot absolute bottom-16 left-16 h-3 w-3 rounded-full bg-saffron shadow-[0_0_18px_rgba(243,201,105,.9)]" />
      </div>
      <div className="container-page relative grid content-start gap-4 py-4 sm:gap-6 sm:py-8 md:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)] md:items-center md:gap-6 md:py-6 lg:grid-cols-[minmax(0,1fr)_480px] lg:items-start lg:gap-10 lg:py-8">
        <div className="hero-enter max-w-[660px] lg:pt-2">
          <p className="eyebrow text-[10px] sm:text-xs">Ludhiana • Punjab • 24/7 rides</p>
          <h1 className="mt-2 font-display text-[17px] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-5xl lg:mt-4 lg:text-[58px]">
            <span className="sm:hidden">Cab rides, made easy.</span>
            <span className="hidden sm:inline">Ludhiana se, har raaste ke liye—<span className="text-leaf">chuno apni ride.</span></span>
          </h1>
          <p className="mt-3 hidden max-w-xl text-[15px] leading-6 text-ink/70 sm:block sm:text-lg sm:leading-8">Clean cabs, polite local drivers and clear fares for every Ludhiana journey.</p>
          <div className="mt-5 hidden gap-3 sm:flex lg:mt-7">
            <Link href="/book" className="btn-primary">Book a Ride</Link>
            <a href="tel:+918559018327" className="btn-secondary"><Phone size={18} />Call now</a>
          </div>
          <div className="mt-5 hidden grid-cols-2 gap-3 sm:grid sm:grid-cols-4 lg:mt-8">
            {[["Professional drivers", ShieldCheck], ["Clean AC cabs", Sparkles], ["24/7 booking", Clock3], ["Clear fares", ShieldCheck]].map(([label, Icon]) => (
              <div key={label as string} className="flex min-h-16 items-center gap-2 rounded-xl border border-line bg-surface/80 px-3 text-xs font-extrabold">
                <Icon size={18} className="shrink-0 text-leaf" />{label as string}
              </div>
            ))}
          </div>
        </div>
        <div className="hero-enter relative card p-2 [animation-delay:80ms] sm:p-5 lg:p-5">
          <div className="mb-1.5 flex items-center justify-between sm:mb-4">
            <div><p className="eyebrow text-[10px]">Quick booking</p><h2 className="sr-only mt-0.5 font-display text-lg font-extrabold sm:not-sr-only sm:text-xl">Tell us where to go</h2></div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-mustard/20 text-leaf sm:h-10 sm:w-10"><Clock3 size={17} /></div>
          </div>
          <BookingForm compact locations={locationOptions} />
        </div>
      </div>
    </section>
  );
}
