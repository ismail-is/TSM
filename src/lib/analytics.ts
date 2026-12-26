export type AnalyticsEventName =
  | "call_click"
  | "whatsapp_click"
  | "booking_form_submit";

interface EventParams {
  location?: string;
  label?: string;
  vehicle?: string;
  trip_type?: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, unknown>
    ) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: EventParams = {}
): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, { ...params });
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }
  } catch {
    // Analytics must never block calling or WhatsApp actions.
  }
}
