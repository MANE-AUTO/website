import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your personal and vehicle information in accordance with the Nigeria Data Protection Act (NDPA).`,
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-charcoal py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-red-light uppercase">
            <ShieldCheck className="h-4 w-4" />
            Legal & Data Protection
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-gray-300 sm:text-base">
            Last updated: January 2027 • {siteConfig.name}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-8 text-sm leading-relaxed text-brand-slate sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              1. Who We Are
            </h2>
            <p className="mt-2.5">
              This Privacy Policy explains how{" "}
              <strong className="text-brand-charcoal">{siteConfig.name}</strong>{" "}
              (&ldquo;{siteConfig.shortName}&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), located at{" "}
              {siteConfig.address.full}, handles information when you browse our website or contact us for automotive diagnostics, repairs, or corporate fleet maintenance. We handle personal data in line with the Nigeria Data Protection Act (NDPA).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              2. Information We Collect
            </h2>
            <p className="mt-2.5">
              Our website does not require user accounts and does not store form submissions on a website database. We only receive information you voluntarily share when you contact us via phone, WhatsApp, email, or in person at our workshop, such as:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>Your name, phone number, WhatsApp number, or company email address.</li>
              <li>Vehicle details (make, model, year, registration/VIN, mileage, and reported symptoms).</li>
              <li>Billing and invoicing details for private customers or corporate fleet accounts.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              3. How We Use Your Information
            </h2>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
              <li>To prepare pre-visit ballpark estimates, diagnostic reports, and formal repair quotes.</li>
              <li>To schedule service bays, communicate repair progress, and notify you when your vehicle is ready.</li>
              <li>To maintain vehicle service logs and corporate fleet maintenance history.</li>
              <li>To issue receipts, invoices, and fulfill legal or accounting obligations.</li>
            </ul>
            <p className="mt-3">
              We do <strong className="text-brand-charcoal">not</strong> sell, rent, or trade your personal or vehicle information to third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              4. Third-Party Services & Embedded Content
            </h2>
            <p className="mt-2.5">
              Our website includes links to external services such as{" "}
              <strong className="text-brand-charcoal">WhatsApp</strong> and an embedded{" "}
              <strong className="text-brand-charcoal">Google Map</strong> on our Contact page. When you interact with WhatsApp or Google Maps, their respective privacy policies and terms govern how they process your data.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              5. Cookies &amp; Analytics
            </h2>
            <p className="mt-2.5">
              With your consent, we use <strong className="text-brand-charcoal">Google Analytics 4 (GA4)</strong> to understand aggregate website traffic—such as which service pages and articles are most helpful to Lagos drivers, and how often visitors tap our WhatsApp, phone, and email links. GA4 uses analytics cookies to measure visits and page performance without identifying you personally. Analytics does not load unless you choose &ldquo;Accept&rdquo; on our cookie notice, and the site works the same if you decline. We remember your choice in your browser. Where analytics is in use, you can change your mind at any time through &ldquo;Cookie Settings&rdquo; at the bottom of any page.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              6. Data Retention & Security
            </h2>
            <p className="mt-2.5">
              We keep workshop job records, diagnostic logs, and invoices only for as long as needed to support your vehicle&apos;s maintenance history, warranty inquiries, corporate fleet audits, and Nigerian statutory accounting requirements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-charcoal">
              7. Your Rights
            </h2>
            <p className="mt-2.5">
              You may request access to, correction of, or deletion of personal contact details we hold about you (subject to legal record-keeping obligations) by contacting us directly.
            </p>
          </div>

          <div className="rounded-xl border border-brand-border bg-brand-surface p-5 sm:p-6">
            <h2 className="text-base font-bold text-brand-charcoal">
              Contact Us About Privacy
            </h2>
            <p className="mt-2 text-sm text-brand-slate">
              Email:{" "}
              <a
                href={`mailto:${siteConfig.contact.fleetEmail}`}
                className="font-semibold text-brand-red hover:underline"
              >
                {siteConfig.contact.fleetEmail}
              </a>
              <br />
              Phone:{" "}
              <a
                href={`tel:${siteConfig.contact.phoneInternational}`}
                className="font-semibold text-brand-charcoal hover:underline"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <br />
              Address: {siteConfig.address.full}
            </p>
            <p className="mt-3 text-xs text-brand-slate">
              See also our{" "}
              <Link href="/terms" className="font-semibold text-brand-red hover:underline">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
