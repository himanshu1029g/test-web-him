"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { PHONE_DISPLAY, WHATSAPP_NUMBER } from "@/data/site";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Fleet", "/fleet"],
  ["Routes", "/routes"],
  ["Fare estimator", "/fare-estimator"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-surface/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between lg:h-[72px]">
        <Link href="/" className="flex items-center" aria-label="Sakshi Taxi Service home">
          <img src="/images/logo-light.svg" width="240" height="64" alt="Sakshi Taxi Service" className="h-10 w-auto lg:h-12" />
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {links.slice(0, 6).map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-bold text-ink/75 transition hover:text-ink">{label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:+91${WHATSAPP_NUMBER}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-extrabold"><Phone size={17} />{PHONE_DISPLAY}</a>
          <Link href="/book" className="btn-primary">Book a Ride</Link>
        </div>
        <button type="button" onClick={() => setOpen(!open)} className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-line lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="border-t border-line bg-surface px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="container-page grid gap-1 px-0">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-lg px-3 font-bold hover:bg-cream">{label}</Link>
            ))}
            <Link href="/book" onClick={() => setOpen(false)} className="btn-primary mt-2">Book a Ride</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
