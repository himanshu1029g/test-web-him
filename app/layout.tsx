import type { Metadata } from "next";
import { Manrope, Source_Sans_3 } from "next/font/google";
import "react-day-picker/style.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import { SITE_NAME, SITE_URL } from "@/data/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-display" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | Ludhiana Taxi`, template: `%s | ${SITE_NAME}` },
  description: "Reliable taxi booking in Ludhiana for local rides, outstation trips, airports and group travel.",
  icons: { icon: "/icons/favicon.svg" },
  openGraph: {
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Sakshi Taxi Service" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${sourceSans.variable} font-body`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
