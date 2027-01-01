import { sendGAEvent } from "@next/third-parties/google";
import { getConsent } from "@/lib/consent";

export type LeadChannel = "whatsapp" | "call" | "email";

/**
 * Records a contact click in GA4. Never pass message text or vehicle details:
 * only the channel and page path are sent.
 */
export function trackLead(channel: LeadChannel) {
  if (!process.env.NEXT_PUBLIC_GA_ID || getConsent() !== "granted") return;
  sendGAEvent("event", "contact_click", {
    channel,
    page_path: window.location.pathname,
  });
}
