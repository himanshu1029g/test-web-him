import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-cream px-4 py-16"><div className="max-w-xl text-center"><p className="eyebrow">404 • Wrong turn</p><h1 className="mt-4 font-display text-5xl font-extrabold">This route is not on the map.</h1><p className="mt-5 leading-7 text-ink/65">Head back home or send us a booking request for the place you need to reach.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/" className="btn-secondary">Back to home</Link><Link href="/book" className="btn-primary">Book a ride</Link></div></div></section>
  );
}
