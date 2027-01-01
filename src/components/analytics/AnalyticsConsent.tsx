"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";
import { LeadTracker } from "@/components/analytics/LeadTracker";
import {
  getBannerOpen,
  getConsent,
  openConsentBanner,
  saveConsent,
  subscribeConsent,
} from "@/lib/consent";

/** Asks before loading Google Analytics; nothing loads until "Accept". */
export function AnalyticsConsent({ gaId }: { gaId: string }) {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);
  const open = useSyncExternalStore(subscribeConsent, getBannerOpen, () => false);

  return (
    <>
      {consent === "granted" && (
        <>
          <GoogleAnalytics gaId={gaId} />
          <LeadTracker />
        </>
      )}

      {open && (
        <section
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-20 z-50 rounded-xl border border-brand-border bg-white p-4 shadow-xl sm:right-auto sm:left-5 sm:max-w-sm lg:bottom-5"
        >
          <p className="text-sm leading-relaxed text-brand-slate">
            Can we use analytics cookies to see how people use this site? The site works the same either way.{" "}
            <Link href="/privacy" className="font-semibold text-brand-red underline">
              Privacy Policy
            </Link>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {(["denied", "granted"] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => saveConsent(choice)}
                className="cursor-pointer rounded-lg bg-brand-charcoal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
              >
                {choice === "granted" ? "Accept" : "Decline"}
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openConsentBanner}
      className="cursor-pointer transition hover:text-white"
    >
      Cookie Settings
    </button>
  );
}
