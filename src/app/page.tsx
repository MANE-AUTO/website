import Link from "next/link";
import {
  Calculator,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  Wrench,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { CORE_SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { PartsExplainer } from "@/components/home/PartsExplainer";

export default function HomePage() {
  const whatsappHeroUrl = getWhatsAppUrl(
    "Hello MANE, I'd like to book a vehicle inspection or service."
  );

  return (
    <>
      {/* 1. Hero Section */}
            {/* 1. Split Hero Section with Real Workshop Imagery */}
      <section className="relative bg-brand-charcoal text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-gray-200 uppercase">
              <span className="h-2 w-2 rounded-full bg-brand-red" />
              Yaba, Lagos Mainland • Private & Fleet Auto Workshop
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Accurate Diagnostics, Honest Estimates & Dependable Auto Repairs in Lagos.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
              From computer fault scanning and routine servicing to AC repairs and full engine overhauls—we keep private cars, SUVs, and corporate fleets safe and road-ready without guesswork.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-hover"
              >
                <Calculator className="h-4 w-4" />
                Get Pre-Visit Estimate
              </Link>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Real Workshop Photo Frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl">
              <img
                src="/images/workshop/hero.jpg"
                alt="Musibau Azeez Nigeria Enterprises auto repair bay in Yaba, Lagos"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                <p className="text-xs font-semibold text-white">
                  32 Imam Raimi Street, Yaba, Lagos
                </p>
                <p className="text-[11px] text-gray-300">
                  Modern OBD-II Diagnostics • Genuine Parts • Fleet Bay
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 2. Enterprise Trust Strip */}
      <section className="border-b border-brand-border bg-brand-surface py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold tracking-widest text-brand-slate uppercase">
            Trusted by Leading Corporate Fleets & Private Vehicle Owners Across Lagos
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {siteConfig.corporateClients.map((client) => (
              <span
                key={client}
                className="text-sm font-bold tracking-tight text-brand-charcoal/80 sm:text-base"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Services Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                Full-Service Auto Repair Under One Roof
              </h2>
              <p className="mt-2.5 text-brand-slate">
                Modern diagnostic scanners, experienced technicians, and quality replacement parts for Japanese, American, and European vehicles.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:underline"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-brand-border bg-white p-6 transition hover:border-brand-red/40 hover:shadow-md"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-brand-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-brand-border/60">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:underline"
                  >
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose MANE */}
      <section className="border-y border-brand-border bg-brand-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              Why Lagos Drivers & Fleet Managers Choose Us
            </h2>
            <p className="mt-2.5 text-brand-slate">
              We eliminate the trial-and-error repairs and surprise bills that make car maintenance stressful.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="rounded-xl bg-white p-6 border border-brand-border">
              <ShieldCheck className="h-8 w-8 text-brand-red" />
              <h3 className="mt-4 text-lg font-bold text-brand-charcoal">
                Diagnostics Before Parts
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                We pinpoint the exact root cause with modern scanning tools before recommending any replacement part.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 border border-brand-border">
              <CheckCircle2 className="h-8 w-8 text-brand-red" />
              <h3 className="mt-4 text-lg font-bold text-brand-charcoal">
                Clear Upfront Estimates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                You approve every job and parts grade before we pick up a wrench—no hidden charges on pickup.
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 border border-brand-border">
              <Clock className="h-8 w-8 text-brand-red" />
              <h3 className="mt-4 text-lg font-bold text-brand-charcoal">
                Dependable Turnaround
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                Structured bay workflow in Yaba designed to get private cars and corporate vehicles back on the road on schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Corporate Fleet Banner */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-brand-charcoal p-8 text-white sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-red uppercase">
                <Building2 className="h-4 w-4" />
                Corporate & Fleet Maintenance
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Managing a Company Fleet in Lagos?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                Reduce vehicle downtime with scheduled preventive maintenance, priority bay access, transparent corporate invoicing, and documented service history.
              </p>
            </div>
            <div className="mt-6 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">
              <Link
                href="/fleet"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
              >
                Explore Fleet Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
