export type AnalyticsEventName =
  | "cta_click"
  | "whatsapp_click"
  | "phone_call_click"
  | "email_click"
  | "instagram_click"
  | "collection_card_click"
  | "gallery_open"
  | "enquiry_submit";

export interface AnalyticsProps {
  label?: string;
  location?: string;
  href?: string;
  [key: string]: string | undefined;
}

// Provider seam — swap this single function body for Plausible/GA4/etc.
// (e.g. window.plausible?.(name, { props }) or gtag("event", name, props)).
export function trackEvent(name: AnalyticsEventName, props: AnalyticsProps = {}): void {
  if (typeof window === "undefined") return;

  console.info("[analytics]", name, props);
}
