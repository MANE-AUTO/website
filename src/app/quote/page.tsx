import type { Metadata } from "next";
import { QuoteTool } from "@/components/quote/QuoteTool";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Pre-Visit Auto Repair Estimate & Fault Triage | Yaba, Lagos",
  description:
    "Get an instant ballpark NGN estimate for routine car servicing, computer scans, AC regas, and brake pads, or submit a fault triage directly to our Yaba workshop.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <div className="bg-brand-surface/50 pb-20">
      <section className="bg-brand-charcoal py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pre-Visit Estimate & Fault Triage
          </h1>
          <p className="mt-3 max-w-2xl text-gray-300">
            Know what to expect before you drive in. Check ballpark pricing for routine maintenance or send us your vehicle symptoms for a quick technician review.
          </p>
        </div>
      </section>

      <section className="mx-auto -mt-6 max-w-5xl px-4 sm:px-6 lg:px-8">
        <QuoteTool />
      </section>
    </div>
  );
}
