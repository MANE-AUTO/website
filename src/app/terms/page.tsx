import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `Service terms, pre-visit estimate disclaimers, parts policies, and workshop conditions for ${siteConfig.name} in Yaba, Lagos.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-charcoal py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-red-light uppercase">
            <FileText className="h-4 w-4" />
            Workshop & Website Terms
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-gray-300 sm:text-base">
            Last updated: December 2026 • {siteConfig.name}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-8 text-sm leading-relaxed text-brand-slate sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2.5">
              By using this website or engaging{" "}
              <strong className="text-brand-charcoal">{siteConfig.name}</strong>{" "}
              (&ldquo;{siteConfig.shortName}&rdquo;) for vehicle diagnostics, servicing, repairs, or corporate fleet maintenance, you agree to these Terms &amp; Conditions.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              2. Pre-Visit Estimates &amp; Pricing
            </h2>
            <p className="mt-2.5">
              Prices shown in our online{" "}
              <Link href="/quote" className="font-semibold text-brand-red hover:underline">
                Pre-Visit Estimate &amp; Fault Triage
              </Link>{" "}
              tool are <strong className="text-brand-charcoal">ballpark NGN ranges</strong> intended for planning purposes only and do not constitute a binding fixed quote. Final pricing depends on physical inspection, diagnostic findings, specific vehicle trim/engine variant, and your chosen parts grade (OEM vs. quality aftermarket).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              3. Diagnostics &amp; Customer Authorization
            </h2>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
              <li>
                No repair work or parts replacement begins until you review and approve the itemized estimate (in person, via WhatsApp, or by corporate LPO/email).
              </li>
              <li>
                If additional hidden faults are discovered during disassembly or testing, we will notify you with an updated estimate for approval before proceeding.
              </li>
              <li>
                Diagnostic scanning and teardown inspection fees apply where applicable, even if a customer chooses not to proceed with repairs.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              4. Parts &amp; Customer-Supplied Components
            </h2>
            <p className="mt-2.5">
              We explain available parts options clearly before procurement. Where a customer supplies their own parts, MANE is responsible solely for installation workmanship and cannot warrant the quality, fitment durability, or failure of customer-supplied parts.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              5. Payment, Vehicle Release &amp; Corporate Accounts
            </h2>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
              <li>
                For private vehicles, full payment is due upon completion of approved work prior to vehicle release, unless agreed otherwise in writing.
              </li>
              <li>
                Approved corporate fleet accounts are billed according to agreed service-level and invoicing terms.
              </li>
              <li>
                Please remove personal valuables from your vehicle before drop-off. While we take reasonable care of all vehicles in our Yaba facility, we cannot be held liable for undeclared personal items left inside a vehicle.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              6. Educational Content Disclaimer
            </h2>
            <p className="mt-2.5">
              Articles, maintenance tips, and car part explainers published on this website are for general informational purposes and do not replace an in-person inspection by a qualified technician.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              7. Governing Law
            </h2>
            <p className="mt-2.5">
              These Terms &amp; Conditions are governed by the laws of the Federal Republic of Nigeria, and any disputes shall be subject to the jurisdiction of the courts of Lagos State.
            </p>
          </div>

          <div className="rounded-xl border border-brand-border bg-brand-surface p-5 sm:p-6">
            <h2 className="text-base font-bold text-brand-charcoal">
              Questions About These Terms?
            </h2>
            <p className="mt-2 text-sm text-brand-slate">
              Reach us at{" "}
              <a
                href={`mailto:${siteConfig.contact.fleetEmail}`}
                className="font-semibold text-brand-red hover:underline"
              >
                {siteConfig.contact.fleetEmail}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${siteConfig.contact.phoneInternational}`}
                className="font-semibold text-brand-charcoal hover:underline"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              . You can also review our{" "}
              <Link href="/privacy" className="font-semibold text-brand-red hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
