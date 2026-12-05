"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { track } from "@/lib/track";

const GA = process.env.NEXT_PUBLIC_GA4_ID ?? "";
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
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

  if (!GA && !PIXEL) return null;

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
      {consent === "yes" && PIXEL && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}
        </Script>
      )}
      {consent === "" && (
        <div className="consent" role="region" aria-label="Cookie consent">
          <p>We use Google Analytics and Meta Pixel cookies to see what works. Allow them?</p>
          <button className="btn" onClick={() => setConsent("yes")}>Allow</button>
          <button className="btn ghost" onClick={() => setConsent("no")}>Decline</button>
        </div>
      )}
    </>
  );
}
