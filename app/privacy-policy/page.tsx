import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Privacy Policy", description: "Placeholder privacy policy for Sakshi Taxi Service.", alternates: { canonical: "/privacy-policy/" } };
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal • Placeholder" title="Privacy Policy" description="This page contains placeholder legal text and must be reviewed before public use." />
      <section className="section-pad"><div className="container-page max-w-[800px] prose prose-slate"><h2>Information you send</h2><p>Booking details entered on this website are assembled into a WhatsApp message. The site does not submit or store these details in a database.</p><h2>WhatsApp and third-party services</h2><p>When you open WhatsApp or an embedded map, that provider may process information under its own privacy policy.</p><h2>Replace this text</h2><p>This placeholder should be replaced with approved wording covering analytics, hosting, cookies and data retention.</p></div></section>
    </>
  );
}
