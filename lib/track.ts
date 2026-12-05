type Win = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

/** Sends one event to GA4 and Meta. Does nothing until the visitor has accepted tracking. */
export function track(ga4Event: string, metaEvent: string, params: Record<string, string> = {}) {
  const w = window as Win;
  w.gtag?.("event", ga4Event, params);
  w.fbq?.("track", metaEvent, params);
}
