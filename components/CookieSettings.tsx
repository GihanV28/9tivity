"use client";

import { setConsent } from "@/components/Tracking";

export default function CookieSettings() {
  if (!process.env.NEXT_PUBLIC_GA4_ID && !process.env.NEXT_PUBLIC_META_PIXEL_ID && !process.env.NEXT_PUBLIC_GTM_ID && !process.env.NEXT_PUBLIC_CLARITY_ID) return null;
  return (
    <li>
      <button
        className="linkbtn"
        onClick={() => {
          setConsent("");
          // Reload so scripts already running are dropped until the visitor chooses again.
          window.location.reload();
        }}
      >
        Cookie settings
      </button>
    </li>
  );
}
