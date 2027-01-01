import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  CalendarCheck,
  FileText,
  ShieldCheck,
  Clock,
  Mail,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { MobileAccordion } from "@/components/ui/MobileAccordion";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Corporate & Fleet Maintenance in Lagos",
  description:
    "Scheduled preventive maintenance, priority bay access, transparent invoicing, and documented service history for corporate fleets in Lagos.",
  path: "/fleet",
});

const FLEET_BENEFITS = [
  {
    icon: Clock,
    title: "Priority Bay Access",
    description:
      "Dedicated workshop scheduling in Yaba to minimize vehicle downtime and keep your operations moving.",
  },
  {
    icon: CalendarCheck,
    title: "Preventive Maintenance Schedules",
    description:
      "Proactive 5,000 km / quarterly service tracking to catch wear-and-tear before it causes roadside breakdowns.",
  },
  {
    icon: FileText,
    title: "Transparent Corporate Invoicing",
    description:
      "Clear, itemized pre-job estimates and formal invoicing built for smooth procurement and finance approvals.",
  },
  {
    icon: ShieldCheck,
    title: "Documented Service Logs",
    description:
      "Full fault-scan readouts and repair history per vehicle to protect fleet safety and long-term resale value.",
  },
];

export default function FleetPage() {
  const fleetWaUrl = getWhatsAppUrl(
    "Hello MANE, I'd like to discuss a corporate fleet maintenance partnership for our company vehicles in Lagos."
  );

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-charcoal py-10 text-white sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-red-light uppercase">
              <Building2 className="h-4 w-4" />
              Corporate & Fleet Solutions
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Reliable Fleet Maintenance for Lagos Businesses
            </h1>
            <p className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">
              We partner with corporate organizations to keep executive sedans, pool vehicles, staff buses, and operational SUVs safe, compliant, and road-ready with predictable maintenance costs.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <a
                href={`mailto:${siteConfig.contact.fleetEmail}?subject=Corporate%20Fleet%20Maintenance%20Inquiry`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                Email Fleet Desk
              </a>
              <a
                href={fleetWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp Fleet Manager
              </a>
            </div>
          </div>

          {/* Fleet Vehicle Photo */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl sm:aspect-[4/3]">
              <Image
                src="/images/workshop/staff-bus.jpg"
                alt="Corporate Toyota Coaster staff bus serviced at Musibau Azeez Nigeria Enterprises in Yaba, Lagos"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                preload
                fetchPriority="high"
                className="object-cover object-[center_65%]"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3.5 sm:p-4">
                <p className="text-xs font-semibold text-white">
                  Staff Buses, SUVs & Executive Sedans
                </p>
                <p className="text-[11px] text-gray-300">
                  Dedicated Fleet Scheduling • Yaba, Lagos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Client Proof */}
      <section className="border-b border-brand-border bg-brand-surface py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-brand-slate uppercase">
            Organizations We Have Served
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5">
            {siteConfig.corporateClients.map((client) => (
              <span
                key={client}
                className="text-sm font-bold text-brand-charcoal/85 sm:text-base"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
            Built for Procurement & Fleet Accountability
          </h2>
          <p className="mt-2 text-sm text-brand-slate sm:mt-2.5 sm:text-base">
            No guesswork, no unapproved parts swaps, and no opaque billing.
          </p>
        </div>

        {/* Mobile Accordion */}
        <div className="mt-6 sm:hidden">
          <MobileAccordion
            hideAbove="sm"
            defaultOpenId={FLEET_BENEFITS[0].title}
            items={FLEET_BENEFITS.map((item) => {
              const Icon = item.icon;
              return {
                id: item.title,
                title: item.title,
                icon: (
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <Icon className="h-4 w-4" />
                  </div>
                ),
                content: (
                  <p className="pt-1 text-sm leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                ),
              };
            })}
          />
        </div>

        {/* Desktop Grid */}
        <div className="mt-10 hidden gap-6 sm:grid sm:grid-cols-2">
          {FLEET_BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-brand-border bg-white p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Direct B2B Onboarding CTA */}
      <section className="border-t border-brand-border bg-brand-surface py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-brand-charcoal sm:text-3xl">
            Ready to Set Up a Fleet Account or Request a Vendor Profile?
          </h2>
          <p className="mt-3 text-sm text-brand-slate sm:text-base">
            Send your fleet size and vehicle mix to{" "}
            <a
              href={`mailto:${siteConfig.contact.fleetEmail}`}
              className="font-semibold text-brand-red hover:underline"
            >
              {siteConfig.contact.fleetEmail}
            </a>{" "}
            or schedule a workshop walkthrough in Yaba.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-charcoal px-6 py-3 text-sm font-semibold text-white transition hover:bg-black"
            >
              Visit Our Workshop
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-border bg-white px-6 py-3 text-sm font-semibold text-brand-charcoal transition hover:bg-gray-50"
            >
              Request an Estimate
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
