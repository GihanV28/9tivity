import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Tracking from "@/components/Tracking";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/content";
import { site, socials } from "@/lib/site";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono", display: "swap" });

const title = "9tivity | Business Growth, SEO and Software in Sri Lanka";
const description =
  "Growth plans for businesses: business audits, digital presence, content, SEO, AEO, GEO, websites and software. Based in Colombo, Sri Lanka.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | 9tivity" },
  description,
  openGraph: { title, description, url: "/", siteName: site.name, type: "website", locale: "en_LK" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${spaceMono.variable}`}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": `${site.url}/#business`,
            name: site.name,
            url: site.url,
            email: site.email,
            description,
            address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
            areaServed: "LK",
            knowsAbout: services.map((s) => s.name),
            sameAs: socials.map((s) => s.url),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <Tracking />
      </body>
    </html>
  );
}
