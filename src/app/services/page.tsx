import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Calculator } from "lucide-react";
import { CORE_SERVICES } from "@/data/services";
import { getWhatsAppUrl } from "@/config/site";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { MobileAccordion } from "@/components/ui/MobileAccordion";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Auto Repair Services in Yaba, Lagos",
  description:
    "Computer fault scanning, routine oil servicing, brake repairs, suspension, auto AC servicing, electrical troubleshooting, engine/gearbox overhauls, panel beating, and painting in Lagos.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-brand-charcoal py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Workshop Services
          </h1>
          <p className="mt-3 max-w-2xl text-gray-300">
            Complete mechanical, electrical, diagnostic, and bodywork care for private sedans, SUVs, and commercial fleets in Yaba, Lagos.
          </p>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Mobile Accordion */}
        <MobileAccordion
          defaultOpenId={CORE_SERVICES[0].id}
          syncHash
          items={CORE_SERVICES.map((service) => {
            const waUrl = getWhatsAppUrl(
              `Hello MANE, I'd like to inquire about ${service.title} for my vehicle.`
            );

            return {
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
                  <ul className="mt-3.5 space-y-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-brand-charcoal"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-red" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:underline"
                  >
                    More about this service <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <div className="mt-4 flex flex-col gap-2.5 border-t border-brand-border pt-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Inquire on WhatsApp
                    </a>
                    <Link
                      href="/quote"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-brand-border px-4 py-2.5 text-sm font-semibold text-brand-charcoal transition hover:bg-brand-surface"
                    >
                      <Calculator className="h-4 w-4 text-brand-red" />
                      Get Estimate
                    </Link>
                  </div>
                </div>
              ),
            };
          })}
        />

        {/* Desktop Grid */}
        <div className="hidden gap-8 md:grid md:grid-cols-2">
          {CORE_SERVICES.map((service) => {
            const waUrl = getWhatsAppUrl(
              `Hello MANE, I'd like to inquire about ${service.title} for my vehicle.`
            );

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 flex flex-col justify-between rounded-xl border border-brand-border bg-white p-7 shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <h2 className="text-xl font-bold text-brand-charcoal">
                      <Link href={`/services/${service.slug}`} className="transition hover:text-brand-red">
                        {service.title}
                      </Link>
                    </h2>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-brand-slate">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-brand-charcoal"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-red" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:underline"
                  >
                    More about this service <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-brand-border pt-5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Inquire on WhatsApp
                  </a>
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 rounded-lg border border-brand-border px-4 py-2.5 text-sm font-semibold text-brand-charcoal transition hover:bg-brand-surface"
                  >
                    <Calculator className="h-4 w-4 text-brand-red" />
                    Get Estimate
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
