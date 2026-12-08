import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY, WHATSAPP_NUMBER } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-night pb-24 text-white sm:pb-8">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/images/logo-dark.svg" width="240" height="64" alt="Sakshi Taxi Service" className="h-12 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">Warm, practical taxi travel for Ludhiana, Punjab and beyond. One-way, round-trip and group journeys, planned around you.</p>
        </div>
        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-wider">Explore</h2>
          <nav className="mt-4 grid gap-3 text-sm text-white/75" aria-label="Footer navigation">
            <Link href="/about">About us</Link><Link href="/services">Services</Link><Link href="/fleet">Our fleet</Link><Link href="/routes">Popular routes</Link><Link href="/faq">FAQs</Link>
          </nav>
        </div>
        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-wider">Legal</h2>
          <nav className="mt-4 grid gap-3 text-sm text-white/75" aria-label="Legal navigation">
            <Link href="/book">Book a ride</Link><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms">Terms</Link><Link href="/contact">Contact</Link>
          </nav>
        </div>
        <address className="not-italic">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-wider">Reach us</h2>
          <div className="mt-4 grid gap-3 text-sm text-white/75">
            <p className="flex gap-2"><MapPin size={17} className="mt-0.5 shrink-0" />{ADDRESS}</p>
            <a className="flex gap-2" href={`tel:+91${WHATSAPP_NUMBER}`}><Phone size={17} />{PHONE_DISPLAY}</a>
            <a className="flex gap-2" href={`mailto:${EMAIL}`}><Mail size={17} />{EMAIL}</a>
            <p className="flex gap-2"><Clock3 size={17} />{HOURS}</p>
          </div>
        </address>
      </div>
      <div className="container-page border-t border-white/10 pt-5 text-xs text-white/55">© {new Date().getFullYear()} Sakshi Taxi Service. All rights reserved.</div>
    </footer>
  );
}
