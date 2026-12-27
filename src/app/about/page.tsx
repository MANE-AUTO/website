import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Wrench, Users, Award, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MobileAccordion } from "@/components/ui/MobileAccordion";

export const metadata: Metadata = {
  title: "About Our Yaba Auto Workshop",
  description:
    "Learn about Musibau Azeez Nigeria Enterprises—our diagnostic-first approach, experienced technicians, and commitment to honest auto repair in Yaba, Lagos.",
};

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Diagnostic Precision",
    description:
      "We test and verify faults with modern scanning tools before recommending any part replacement.",
  },
  {
    icon: Wrench,
    title: "Quality Parts & Workmanship",
    description:
      "We clearly explain OEM vs. quality aftermarket options so you always know what goes into your vehicle.",
  },
  {
    icon: Users,
    title: "Clear Communication",
    description:
      "Plain-English explanations, itemized estimates, and direct updates via phone or WhatsApp.",
  },
  {
    icon: Award,
    title: "Built for Long-Term Trust",
    description:
      "From single-car families to major Lagos corporate fleets, our reputation is built on repeat clients.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-charcoal py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            About {siteConfig.name}
          </h1>
          <p className="mt-3 max-w-2xl text-gray-300">
            A full-service auto repair and fleet maintenance workshop in Yaba, Lagos built on accurate diagnostics, honest pricing, and dependable turnaround.
          </p>
        </div>
      </section>

      {/* Story + Photo */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              Who We Are
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              Taking the Stress and Guesswork Out of Car Maintenance in Lagos
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-slate sm:text-base">
              <p>
                Finding a dependable mechanic shouldn&apos;t feel like a gamble. At{" "}
                <strong className="text-brand-charcoal">{siteConfig.name}</strong>, we combine hands-on mechanical experience with modern computer diagnostics to fix vehicles right the first time.
              </p>
              <p>
                Located centrally at{" "}
                <strong className="text-brand-charcoal">
                  {siteConfig.address.street}, {siteConfig.address.area}, {siteConfig.address.city}
                </strong>
                , our workshop serves private car owners across Lagos Mainland and Island, alongside corporate fleet accounts that depend on reliable daily uptime.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-border bg-brand-surface">
              <Image
                src="/images/workshop/yard.jpg"
                alt="Musibau Azeez Nigeria Enterprises workshop yard in Yaba, Lagos with sedans, SUVs, and fleet vehicles"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Standards */}
      <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
            How We Work
          </h2>

          {/* Mobile Accordion */}
          <div className="mt-6 sm:hidden">
            <MobileAccordion
              hideAbove="sm"
              defaultOpenId={CORE_VALUES[0].title}
              items={CORE_VALUES.map((val) => {
                const Icon = val.icon;
                return {
                  id: val.title,
                  title: val.title,
                  icon: <Icon className="h-5 w-5 text-brand-red" />,
                  content: (
                    <p className="pt-1 text-sm leading-relaxed text-brand-slate">
                      {val.description}
                    </p>
                  ),
                };
              })}
            />
          </div>

          {/* Desktop Grid */}
          <div className="mt-8 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-xl border border-brand-border bg-white p-6"
                >
                  <Icon className="h-7 w-7 text-brand-red" />
                  <h3 className="mt-4 text-base font-bold text-brand-charcoal">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-extrabold text-brand-charcoal">
          Need an Honest Second Opinion or Routine Service?
        </h2>
        <p className="mt-2 text-sm text-brand-slate">
          Get a pre-visit estimate online or stop by our Yaba workshop.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3.5">
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
          >
            Get Pre-Visit Estimate
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-border px-6 py-3 text-sm font-semibold text-brand-charcoal transition hover:bg-brand-surface"
          >
            Directions & Contact
          </Link>
        </div>
      </section>
    </div>
  );
}
