"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { track } from "@/lib/track";

// Public IDs, used on production builds when no env var is set.
const LIVE = process.env.NODE_ENV === "production";
const GA = process.env.NEXT_PUBLIC_GA4_ID || (LIVE ? "G-KQ1Q84T6S8" : "");
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const GTM = process.env.NEXT_PUBLIC_GTM_ID || (LIVE ? "GTM-WKT2822H" : "");
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID ?? "";
const KEY = "9t-consent";
const EVENT = "9t-consent-change";
let memory = "";

function read() {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}
export function setConsent(value: string) {
  memory = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export default function Tracking() {
  const consent = useSyncExternalStore(subscribe, read, () => "server");

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element).closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("contact_whatsapp", "Contact", { method: "whatsapp" });
      if (href.startsWith("mailto:")) track("contact_email", "Contact", { method: "email" });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA && !PIXEL && !GTM && !CLARITY) return null;

  return (
    <>
      {consent === "yes" && GA && (
        <>
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA}');`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
        </>
      )}
      {/* GA4 is loaded above, so do not add a GA4 tag inside the GTM container or visits count twice. */}
      {consent === "yes" && GTM && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f)})(window,document,'script','dataLayer','${GTM}');`}
        </Script>
      )}
      {consent === "yes" && CLARITY && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY}");window.clarity("consentv2",{ad_Storage:"granted",analytics_Storage:"granted"});`}
        </Script>
      )}
      {consent === "yes" && PIXEL && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}
        </Script>
      )}
      {consent === "" && (
        <div className="consent" role="region" aria-label="Cookie consent">
          <p>We use analytics and advertising cookies to see what works. Allow them?</p>
          <button className="btn" onClick={() => setConsent("yes")}>Allow</button>
          <button className="btn ghost" onClick={() => setConsent("no")}>Decline</button>
        </div>
      )}
    </>
  );
}
