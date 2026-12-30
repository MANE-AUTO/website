import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Wrench,
  Users,
  Award,
  ArrowRight,
  Quote,
  Car,
  Bus,
  Truck,
  Gauge,
  Briefcase,
  Zap,
  Hammer,
  Paintbrush,
  Snowflake,
  ClipboardList,
  Calculator,
  BarChart3,
  Headset,
  TrendingUp,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { MobileAccordion } from "@/components/ui/MobileAccordion";

export const metadata: Metadata = {
  title: "About Us | Our Story Since 1992",
  description:
    "From a one-man repair practice in 1992 to a 40+ strong team servicing close to 1,000 vehicles a year. Meet Chairman Musibau Adewale Azeez and the story of Musibau Azeez Nigeria Enterprises, trusted by APM Terminals, C&I Leasing, Maersk, PZ Cussons and more.",
};

const STATS = [
  { value: "30+", label: "Years of hands-on experience" },
  { value: "15+", label: "Major companies served" },
  { value: "~1,000", label: "Vehicles serviced in 2026" },
  { value: "40+", label: "Staff, interns & apprentices" },
];

const TIMELINE = [
  {
    year: "1992",
    title: "One Mechanic, One Promise",
    body: "Musibau Adewale Azeez starts out taking panel beating and mechanical repair jobs on his own and through local partnerships. With no flashy signboard, he builds his reputation strictly on reliable repairs and word-of-mouth.",
  },
  {
    year: "1999",
    title: "The First Big Corporate Trust",
    body: "C&I Leasing appoints him as a major maintenance vendor. Keeping a leasing fleet on the road leaves no room for guesswork, and that discipline becomes the backbone of how we work today.",
  },
  {
    year: "2005",
    title: "Port-Scale Fleets",
    body: "APM Terminals comes on board. Servicing vehicles that keep one of West Africa’s busiest port operations moving raises the bar on turnaround, reporting and reliability.",
  },
  {
    year: "2006",
    title: "MANE Is Officially Born",
    body: "The practice is formally registered as Musibau Azeez Nigeria Enterprises. It has a name, a structure, and a team of 11 people ready to grow.",
  },
  {
    year: "2006 – 2025",
    title: "Two Decades of Steady Growth",
    body: "Over 15 major companies trust MANE with executive SUVs, sedans, staff movement buses, 18- and 30-seater fleets, sports cars and trucks, alongside a growing base of private car owners across Lagos.",
  },
  {
    year: "2026",
    title: "Close to 1,000 Vehicles in One Year",
    body: "From about 50 cars a year at the start to close to 1,000 independent repairs and services in 2026 alone, delivered by a 40+ strong team across every department.",
  },
];

const GROWTH = [
  { from: "50", to: "~1,000", unit: "vehicles serviced per year", fromLabel: "At the start", toLabel: "In 2026" },
  { from: "11", to: "40+", unit: "staff, interns & apprentices", fromLabel: "In 2006", toLabel: "Today" },
];

const BRANDS = ["Toyota", "Lexus", "Mercedes-Benz", "BMW", "Land Rover", "Chevrolet", "& many more"];

const VEHICLE_TYPES = [
  { icon: Briefcase, label: "Executive SUVs" },
  { icon: Car, label: "Sedans" },
  { icon: Bus, label: "Staff buses (18- & 30-seater)" },
  { icon: Gauge, label: "Sports cars" },
  { icon: Truck, label: "Trucks" },
];

const TEAM = [
  {
    group: "In the Workshop",
    roles: [
      { icon: Wrench, label: "Mechanics" },
      { icon: Zap, label: "Auto electricians & rewiring" },
      { icon: Hammer, label: "Panel beaters" },
      { icon: Paintbrush, label: "Painters" },
      { icon: Snowflake, label: "AC specialists" },
    ],
  },
  {
    group: "Behind the Scenes",
    roles: [
      { icon: ClipboardList, label: "Admin officers" },
      { icon: Calculator, label: "Accountants" },
      { icon: BarChart3, label: "Data analysts" },
      { icon: Headset, label: "Customer experience team" },
    ],
  },
];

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
          <span className="text-xs font-semibold tracking-wider text-brand-red-light uppercase">
            About {siteConfig.shortName}
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Keeping Lagos Moving Since 1992
          </h1>
          <p className="mt-4 max-w-2xl text-gray-300 sm:text-lg">
            What started as one mechanic with a toolbox and a promise has grown into a 40+ strong team trusted by some of Nigeria&apos;s biggest companies, and by thousands of everyday drivers.
          </p>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-brand-border bg-brand-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-brand-border lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-brand-surface px-4 py-7 text-center sm:py-9">
              <p className="text-3xl font-extrabold tracking-tight text-brand-red tabular-nums sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-brand-slate sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Chairman spotlight */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative aspect-[818/920] overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_50%_35%,#FBFAF8_0%,#EFEBE6_55%,#E4DDD5_100%)]">
                <div className="absolute inset-x-0 top-[6.5%] bottom-0">
                  <Image
                    src="/images/ceo-portrait.png"
                    alt="Musibau Adewale Azeez, Chairman and CEO of Musibau Azeez Nigeria Enterprises"
                    fill
                    preload
                    sizes="(max-width: 1024px) 384px, 40vw"
                    className="object-contain object-bottom drop-shadow-[0_10px_24px_rgba(30,32,34,0.18)]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#E4DDD5]/70 to-transparent"
                />
              </div>
              <div className="absolute -bottom-5 left-4 right-4 rounded-xl border border-brand-border bg-white px-5 py-4 shadow-lg sm:left-6 sm:right-auto">
                <p className="text-base font-bold text-brand-charcoal">Musibau Adewale Azeez</p>
                <p className="text-sm font-medium text-brand-red">Chairman &amp; CEO</p>
              </div>
            </div>
          </div>

          <div className="mt-6 lg:col-span-7 lg:mt-0">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              Meet Our Founder
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              A Body Work Craftsman With a Mechanic&apos;s Mind
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-slate sm:text-base">
              <p>
                <strong className="text-brand-charcoal">Musibau Adewale Azeez</strong> is, first and foremost, a body work technician. He began his career as a panel beater in 1992, working independently and in partnership, and over the years built a vast knowledge of mechanical repairs to match. That rare combination means he understands a vehicle from the outer shell to the engine, and he built his name the old-fashioned way: doing the job properly, charging fairly and standing behind every repair.
              </p>
              <p>
                By 1999, that reputation had earned him a major vendor role with C&amp;I Leasing, and APM Terminals followed in 2005. A year later, he formally registered{" "}
                <strong className="text-brand-charcoal">{siteConfig.name}</strong>, turning a trusted personal practice into a full-service auto workshop built to last. Today, he leads a team of more than 40 people and still treats every vehicle that enters the workshop as if his own name were on it, because it is.
              </p>
            </div>

            <figure className="mt-8 rounded-2xl border-l-4 border-brand-red bg-brand-surface p-6 sm:p-7">
              <Quote className="h-7 w-7 text-brand-red" aria-hidden="true" />
              <blockquote className="mt-3 text-base leading-relaxed font-medium text-brand-charcoal italic sm:text-lg">
                &ldquo;When I started out as a panel beater in 1992, all I had was my hands, my tools and one promise: fix it right and tell the owner the truth. The cars have changed, the tools have changed and our team has grown beyond what I imagined, but that promise is still the first thing every new apprentice learns in this workshop.&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-brand-slate">
                Musibau Adewale Azeez, Chairman &amp; CEO
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Our Story timeline */}
      <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              Our Story
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              From a Single Toolbox to One of Lagos&apos; Most Trusted Workshops
            </h2>
          </div>

          <ol className="relative mt-10 space-y-8 border-l-2 border-brand-border pl-7 sm:ml-2 sm:pl-10">
            {TIMELINE.map((item, i) => (
              <li key={item.year} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[2.3rem] h-4 w-4 rounded-full border-4 border-brand-surface sm:-left-[3.05rem] ${
                    i === TIMELINE.length - 1 ? "bg-brand-red ring-4 ring-brand-red/20" : "bg-brand-charcoal"
                  }`}
                />
                <p className="text-sm font-extrabold tracking-wide text-brand-red">{item.year}</p>
                <h3 className="mt-1 text-lg font-bold text-brand-charcoal">{item.title}</h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-brand-slate sm:text-base">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Growth in numbers */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
            Growth You Can Measure
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
            Our Customers Keep Coming Back and Bringing Others With Them
          </h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {GROWTH.map((g) => (
            <div key={g.unit} className="rounded-2xl border border-brand-border p-6 sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-brand-slate uppercase">{g.fromLabel}</p>
                  <p className="mt-1 text-3xl font-extrabold text-brand-slate/70 tabular-nums sm:text-4xl">{g.from}</p>
                </div>
                <TrendingUp className="mb-2 h-8 w-8 shrink-0 text-brand-red" aria-hidden="true" />
                <div className="text-right">
                  <p className="text-xs font-semibold tracking-wider text-brand-red uppercase">{g.toLabel}</p>
                  <p className="mt-1 text-4xl font-extrabold text-brand-charcoal tabular-nums sm:text-5xl">{g.to}</p>
                </div>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-brand-surface">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-brand-border via-brand-red-light to-brand-red" />
              </div>
              <p className="mt-3 text-sm font-medium text-brand-slate">{g.unit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vehicles & brands */}
      <section className="bg-brand-charcoal py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-wider text-brand-red-light uppercase">
                What We Work On
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                From the MD&apos;s SUV to the 30-Seater Staff Bus
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                Three decades of corporate and private work means there&apos;s very little we haven&apos;t had on our lifts, across every major brand on Nigerian roads.
              </p>
            </div>
            <div className="space-y-8 lg:col-span-7">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {VEHICLE_TYPES.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-medium"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-brand-red-light" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
              <div>
                <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Brands we service</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {BRANDS.map((brand) => (
                    <li
                      key={brand}
                      className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-semibold text-white"
                    >
                      {brand}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              Our People
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              From 11 People to a 40+ Strong Team
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
              Our team of skilled staff, interns and apprentices comes from many fields and backgrounds. Every car gets a specialist, and every customer gets a real person who knows their vehicle&apos;s history.
            </p>
            <div className="mt-6 rounded-xl border border-dashed border-brand-red/40 bg-brand-red/5 p-5">
              <p className="text-sm font-bold text-brand-charcoal">We&apos;re still growing.</p>
              <p className="mt-1 text-sm text-brand-slate">
                Skilled technician, eager apprentice or office professional? We&apos;d love to hear from you.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                <a
                  href={getWhatsAppUrl("Hello MANE, I'm interested in joining your team.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-red hover:text-brand-red-hover"
                >
                  Message us on WhatsApp <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/contact" className="text-brand-charcoal underline-offset-4 hover:underline">
                  Visit the workshop
                </Link>
              </div>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {TEAM.map((team) => (
              <div key={team.group} className="rounded-2xl border border-brand-border bg-brand-surface p-6">
                <h3 className="text-base font-bold text-brand-charcoal">{team.group}</h3>
                <ul className="mt-4 space-y-3">
                  {team.roles.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-3 text-sm text-brand-slate">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white">
                        <Icon className="h-4 w-4 text-brand-red" aria-hidden="true" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold tracking-tight text-brand-charcoal sm:text-2xl">
            Trusted by Leading Companies in Nigeria
          </h2>
          <p className="mt-2 text-sm text-brand-slate">Our current official corporate fleet partners</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {siteConfig.corporateClients.map((client) => (
              <li
                key={client}
                className="rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-bold text-brand-charcoal"
              >
                {client}
              </li>
            ))}
          </ul>
          <Link
            href="/fleet"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:text-brand-red-hover"
          >
            Explore our fleet maintenance programme <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-12 sm:py-16">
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
      <section className="bg-brand-charcoal py-14 text-center text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold">
            Over 30 Years of Experience, Ready for Your Car
          </h2>
          <p className="mt-2 text-sm text-gray-300">
            Get a pre-visit estimate online or stop by our Yaba workshop at {siteConfig.address.street}.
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
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Directions &amp; Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
