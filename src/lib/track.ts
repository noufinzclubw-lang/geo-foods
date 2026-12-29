type Win = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
export type TrackEvent = "enquiry_submit" | "whatsapp_click" | "call_click";
/** Sends to GA4 and Meta Pixel when their IDs are set; otherwise does nothing. */
export function track(event: TrackEvent, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as Win;
  w.gtag?.("event", event, params);
  w.fbq?.("trackCustom", event, params);
}
