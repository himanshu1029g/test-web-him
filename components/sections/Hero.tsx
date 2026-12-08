import Link from "next/link";
import { Clock3, Phone, ShieldCheck, Sparkles } from "lucide-react";
import BookingForm from "@/components/booking/BookingForm";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-cream">
      <div className="absolute inset-y-0 right-0 hidden w-[38%] bg-road lg:block">
        <div className="absolute left-10 top-14 h-px w-[80%] rotate-[-18deg] bg-mustard/50" />
        <div className="absolute left-28 top-32 h-px w-[70%] rotate-[-18deg] border-t border-dashed border-saffron/50" />
        <span className="hero-road-dot absolute bottom-16 left-16 h-3 w-3 rounded-full bg-saffron shadow-[0_0_18px_rgba(243,201,105,.9)]" />
      </div>
      <div className="container-page relative grid gap-5 py-7 sm:py-10 lg:grid-cols-[1fr_420px] lg:items-center lg:gap-10 lg:py-20">
        <div className="hero-enter max-w-[660px]">
          <p className="eyebrow">Local rides • Punjab highways • 24/7</p>
          <h1 className="mt-3 font-display text-[34px] font-extrabold leading-[1.04] tracking-[-0.04em] text-ink sm:text-5xl lg:mt-4 lg:text-[58px]">
            Ludhiana se, har raaste ke liye—<span className="text-leaf">chuno apni ride.</span>
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-6 text-ink/70 sm:mt-5 sm:text-lg sm:leading-8">Clean cabs, polite local drivers and clear fares for every Ludhiana journey.</p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:gap-3 lg:mt-7">
            <Link href="/book" className="btn-primary">Book a Ride</Link>
            <a href="tel:+918559018327" className="btn-secondary"><Phone size={18} />Call now</a>
          </div>
          <div className="mt-5 hidden grid-cols-2 gap-3 sm:grid sm:grid-cols-4 lg:mt-8">
            {[["Professional drivers", ShieldCheck], ["Clean AC cabs", Sparkles], ["24/7 booking", Clock3], ["Clear fares", ShieldCheck]].map(([label, Icon]) => (
              <div key={label as string} className="flex min-h-16 items-center gap-2 rounded-xl border border-line bg-white/70 px-3 text-xs font-extrabold">
                <Icon size={18} className="shrink-0 text-leaf" />{label as string}
              </div>
            ))}
          </div>
        </div>
        <div className="relative card p-5 lg:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div><p className="eyebrow">Quick booking</p><h2 className="mt-1 font-display text-xl font-extrabold">Tell us where to go</h2></div>
            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-mustard/20 text-leaf sm:flex"><Clock3 size={19} /></div>
          </div>
          <BookingForm compact />
        </div>
      </div>
    </section>
  );
}
