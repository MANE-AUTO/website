import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Calculator,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";
import { CORE_SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { PartsExplainer } from "@/components/home/PartsExplainer";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { MobileAccordion } from "@/components/ui/MobileAccordion";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const whatsappHeroUrl = getWhatsAppUrl(
    "Hello MANE, I'd like to book a vehicle inspection or service."
  );

  return (
    <>
      {/* 1. Split Hero Section with Real Workshop Imagery */}
      <section className="relative bg-brand-charcoal text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-7">
            <h1 className="text-[1.75rem] leading-[1.18] font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Accurate Diagnostics, Honest Estimates & Dependable Auto Repairs in Lagos.
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-gray-300 sm:mt-5 sm:text-lg">
              From computer fault scanning and routine servicing to AC repairs and full engine overhauls—we keep private cars, SUVs, and corporate fleets safe and road-ready without guesswork.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-3.5">
              <Link
                href="/quote"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-hover sm:w-auto"
              >
                <Calculator className="h-4 w-4" />
                Get Pre-Visit Estimate
              </Link>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Real Workshop Photo Frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl sm:aspect-[4/3]">
              <Image
                src="/images/workshop/hero.jpg"
                alt="Musibau Azeez Nigeria Enterprises auto repair bay in Yaba, Lagos"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                preload
                fetchPriority="high"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3.5 sm:p-4">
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
      <ClientMarquee />

      {/* 3. Core Services Grid */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                Full-Service Auto Repair Under One Roof
              </h2>
              <p className="mt-2 text-sm text-brand-slate sm:mt-2.5 sm:text-base">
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

          {/* Mobile Accordion */}
          <div className="mt-6 sm:hidden">
            <MobileAccordion
              hideAbove="sm"
              defaultOpenId={CORE_SERVICES[0].id}
              items={CORE_SERVICES.map((service) => ({
                id: service.id,
                title: service.title,
                icon: (
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <ServiceIcon name={service.iconName} className="h-4 w-4" />
                  </div>
                ),
                content: (
                  <div className="pt-1">
                    <p className="text-sm leading-relaxed text-brand-slate">
                      {service.shortDescription}
                    </p>
                    <Link
                      href={`/services#${service.id}`}
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:underline"
                    >
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ),
              }))}
            />
          </div>

          {/* Desktop Grid */}
          <div className="mt-10 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service, idx) => {
              const isFeaturedLast = idx === CORE_SERVICES.length - 1;
              return (
                <div
                  key={service.id}
                  className={`flex flex-col justify-between rounded-xl border border-brand-border bg-white p-6 transition hover:border-brand-red/40 hover:shadow-md ${
                    isFeaturedLast
                      ? "sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8"
                      : ""
                  }`}
                >
                  <div className={isFeaturedLast ? "lg:flex lg:items-center lg:gap-5" : ""}>
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </div>
                    <div className={isFeaturedLast ? "mt-4 lg:mt-0" : ""}>
                      <h3
                        className={`text-lg font-bold text-brand-charcoal ${
                          isFeaturedLast ? "" : "mt-4"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed text-brand-slate ${
                          isFeaturedLast ? "lg:mt-1 lg:max-w-2xl" : ""
                        }`}
                      >
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div
                    className={
                      isFeaturedLast
                        ? "mt-5 shrink-0 border-t border-brand-border/60 pt-4 lg:mt-0 lg:border-t-0 lg:pt-0"
                        : "mt-5 border-t border-brand-border/60 pt-4"
                    }
                  >
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:underline"
                    >
                      Learn more <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Parts Explainer */}
      <PartsExplainer />

      {/* 5. Why Choose MANE */}
      <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              Why Lagos Drivers & Fleet Managers Choose Us
            </h2>
            <p className="mt-2 text-sm text-brand-slate sm:mt-2.5 sm:text-base">
              We eliminate the trial-and-error repairs and surprise bills that make car maintenance stressful.
            </p>
          </div>

          {/* Mobile Accordion */}
          <div className="mt-6 md:hidden">
            <MobileAccordion
              defaultOpenId="diagnostics-first"
              items={[
                {
                  id: "diagnostics-first",
                  title: "Diagnostics Before Parts",
                  icon: <ShieldCheck className="h-5 w-5 text-brand-red" />,
                  content: (
                    <p className="pt-1 text-sm leading-relaxed text-brand-slate">
                      We pinpoint the exact root cause with modern scanning tools before recommending any replacement part.
                    </p>
                  ),
                },
                {
                  id: "upfront-estimates",
                  title: "Clear Upfront Estimates",
                  icon: <CheckCircle2 className="h-5 w-5 text-brand-red" />,
                  content: (
                    <p className="pt-1 text-sm leading-relaxed text-brand-slate">
                      You approve every job and parts grade before we pick up a wrench—no hidden charges on pickup.
                    </p>
                  ),
                },
                {
                  id: "dependable-turnaround",
                  title: "Dependable Turnaround",
                  icon: <Clock className="h-5 w-5 text-brand-red" />,
                  content: (
                    <p className="pt-1 text-sm leading-relaxed text-brand-slate">
                      Structured bay workflow in Yaba designed to get private cars and corporate vehicles back on the road on schedule.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          {/* Desktop Grid */}
          <div className="mt-10 hidden gap-6 md:grid md:grid-cols-3 md:gap-8">
            <div className="rounded-xl border border-brand-border bg-white p-6">
              <ShieldCheck className="h-8 w-8 text-brand-red" />
              <h3 className="mt-4 text-lg font-bold text-brand-charcoal">
                Diagnostics Before Parts
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                We pinpoint the exact root cause with modern scanning tools before recommending any replacement part.
              </p>
            </div>

            <div className="rounded-xl border border-brand-border bg-white p-6">
              <CheckCircle2 className="h-8 w-8 text-brand-red" />
              <h3 className="mt-4 text-lg font-bold text-brand-charcoal">
                Clear Upfront Estimates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                You approve every job and parts grade before we pick up a wrench—no hidden charges on pickup.
              </p>
            </div>

            <div className="rounded-xl border border-brand-border bg-white p-6">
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

      {/* 6. Corporate Fleet Banner */}
      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-brand-charcoal p-6 text-white sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-red-light uppercase">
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover sm:w-auto"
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
