import type { Metadata } from "next";
import { introScript } from "@/components/IntroGate";
import { Archivo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Tracking from "@/components/Tracking";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/content";
import { site, socials } from "@/lib/site";

// Archivo for the whole site: the same family as the 9tivity logo. One variable file covers every weight.
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });

const title = "9tivity | Outcome-Delivering Growth Firm in Sri Lanka";
const description =
  "SEO, AI Visibility and Growth Agency. We help businesses get found in Google, ChatGPT, AI search & provide software solutions then turn visits into customers.";

const freshReload = `(function(){try{var n=performance.getEntriesByType("navigation")[0];if(!n||n.type!=="reload")return;history.scrollRestoration="manual";if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);var top=function(){window.scrollTo({top:0,left:0,behavior:"instant"})};top();addEventListener("DOMContentLoaded",top,{once:true});addEventListener("load",function(){top();requestAnimationFrame(top)},{once:true})}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | 9tivity" },
  description,
  openGraph: { title, description, url: "/", siteName: site.name, type: "website", locale: "en_LK" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || "utNdjHfZ5MgvzBia2xTzg_UA-sN7pLecJ-HCQ9-xMmQ" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* A refresh starts the page fresh from the top: drop any #section from the address and skip the
            browser restoring the old scroll position. Shared links like /#contact still jump to their section. */}
        <script dangerouslySetInnerHTML={{ __html: freshReload }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "@id": `${site.url}/#business`,
            name: site.name,
            url: site.url,
            logo: `${site.url}/9tivity_monogram_black-on-green.png`,
            image: `${site.url}/9tivity_wordmark_black-on-white.png`,
            email: site.email,
            description,
            slogan: "Get found. Get enquiries. Grow.",
            address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
            areaServed: "LK",
            knowsAbout: services.map((s) => s.name),
            sameAs: socials.map((s) => s.url),
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            name: site.name,
            url: site.url,
            publisher: { "@id": `${site.url}/#business` },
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
