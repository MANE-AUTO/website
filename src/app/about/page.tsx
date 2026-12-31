import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Wrench,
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
  Droplets,
  Building2,
  ClipboardList,
  Calculator,
  BarChart3,
  Headset,
  BadgeCheck,
  GraduationCap,
  ScanLine,
  Target,
  Eye,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { MobileAccordion } from "@/components/ui/MobileAccordion";

export const metadata: Metadata = {
  title: "About Us | Our Story Since 1992",
  description:
    "Built on craftsmanship, trusted for generations. Meet Chairman & CEO Musibau Adewale Azeez and discover how Musibau Azeez Nigeria Enterprises (CAC RC 9326776) grew from a panel beater's toolbox in 1992 into a 40+ strong auto workshop in Yaba, Lagos.",
};

const STATS = [
  { value: "30+", label: "Years of automotive experience" },
  { value: "15+", label: "Major companies served" },
  { value: "~1,000", label: "Vehicles serviced in 2026" },
  { value: "40+", label: "Staff, interns & apprentices" },
];

const CAPABILITIES = [
  { icon: Wrench, label: "Mechanical repairs" },
  { icon: Zap, label: "Auto electrical work" },
  { icon: Hammer, label: "Panel beating" },
  { icon: Paintbrush, label: "Painting" },
  { icon: Snowflake, label: "Air conditioning" },
  { icon: Droplets, label: "Routine servicing" },
  { icon: Building2, label: "Fleet maintenance" },
];

const TIMELINE = [
  {
    year: "1992",
    title: "The Beginning",
    body: "Musibau Adewale Azeez begins his professional journey as a panel beater, working independently and through local partnerships. With no flashy signboard, he builds his reputation strictly on quality repairs, fair pricing and customer trust.",
  },
  {
    year: "1999",
    title: "Corporate Recognition",
    body: "C&I Leasing appoints him as a major vehicle maintenance vendor. Keeping a leasing fleet on the road leaves no room for guesswork, and that discipline becomes the backbone of how we work today.",
  },
  {
    year: "2005",
    title: "Expanding Corporate Partnerships",
    body: "APM Terminals becomes a corporate client. Servicing the vehicles that keep one of West Africa’s busiest port operations moving expands the scope of our fleet maintenance experience.",
  },
  {
    year: "2006",
    title: "Formal Business Registration",
    body: `Musibau Azeez Nigeria Enterprises is registered with the Corporate Affairs Commission under ${siteConfig.rcNumber}, beginning a new chapter of structured business growth with a team of 11.`,
  },
  {
    year: "Today",
    title: "A Growing Automotive Institution",
    body: "With over 40 team members and experience serving more than 15 major companies, MANE continues to support motorists and corporate fleets across Lagos, growing from about 50 vehicles a year at the start to close to 1,000 repairs and services in 2026 alone.",
  },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We believe in honest assessments, transparent pricing and clear communication at every stage of a repair.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "We take pride in our workmanship and approach every vehicle with care and attention to detail.",
  },
  {
    icon: Briefcase,
    title: "Professionalism",
    description:
      "We maintain high standards in service delivery, technical practice and customer relationships.",
  },
  {
    icon: ScanLine,
    title: "Innovation",
    description:
      "We combine decades of hands-on experience with modern diagnostic tools and evolving automotive techniques.",
  },
  {
    icon: GraduationCap,
    title: "People Development",
    description:
      "We invest in our team and the training of apprentices to help develop the next generation of automotive professionals.",
  },
];

const BRANDS = [
  "Toyota",
  "Lexus",
  "Honda",
  "Hyundai",
  "Mitsubishi",
  "Nissan",
  "Mercedes-Benz",
  "BMW",
  "Land Rover",
  "Chevrolet",
  "& many more",
];

const VEHICLE_TYPES = [
  { icon: Car, label: "Sedans" },
  { icon: Briefcase, label: "Executive SUVs" },
  { icon: Truck, label: "Pickups" },
  { icon: Gauge, label: "Sports cars" },
  { icon: Truck, label: "Trucks" },
  { icon: Bus, label: "Staff buses (18- & 30-seater)" },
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

const RELATIONSHIPS = [
  "C&I Leasing",
  "APM Terminals",
  "Maersk Nigeria Ltd",
  "PZ Cussons",
  "Dubri Oil",
  "UTL Trustees",
];

const WHY_CHOOSE_US = [
  "Over 30 years of automotive experience",
  `CAC-registered business, ${siteConfig.rcNumber}`,
  "Skilled and experienced automotive technicians",
  "Modern vehicle diagnostics",
  "Transparent estimates and service updates",
  "Mechanical, electrical and bodywork expertise",
  "Corporate fleet maintenance capabilities",
  "Convenient workshop location in Yaba, Lagos",
];

export default function AboutPage() {
  const workingHours = siteConfig.hours[0];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-brand-charcoal py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-wider text-brand-red-light uppercase">
            Our Story
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.1]">
            Built on Craftsmanship. Trusted for Generations.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            Every great business begins with a purpose. Ours began in 1992 with a skilled craftsman, a set of tools, and a commitment to fixing vehicles with honesty and precision.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Today, <strong className="font-semibold text-white">{siteConfig.name} ({siteConfig.shortName})</strong> is a full-service automotive workshop in Yaba, Lagos, providing professional vehicle repairs, diagnostics, maintenance and fleet management services, trusted by individual motorists and leading companies across Nigeria.
          </p>
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-gray-200 sm:text-sm">
            <BadgeCheck className="h-4 w-4 shrink-0 text-brand-red-light" aria-hidden="true" />
            CAC Registered Business <span className="text-gray-500" aria-hidden="true">|</span> {siteConfig.rcNumber}
          </div>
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

      {/* About MANE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              About {siteConfig.shortName}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              A Legacy of Excellence in Automotive Care
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-slate sm:text-base">
              <p>
                {siteConfig.name} was built around a simple belief: every vehicle deserves professional attention, and every customer deserves a service they can trust.
              </p>
              <p>
                From humble beginnings, we have grown into a multidisciplinary automotive workshop with over 40 staff members, interns and apprentices. Our team combines practical expertise with modern diagnostic technology to serve private vehicle owners and corporate fleet operators alike.
              </p>
            </div>

            <p className="mt-6 text-xs font-semibold tracking-wider text-brand-slate uppercase">
              Our capabilities
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CAPABILITIES.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface px-3.5 py-1.5 text-xs font-semibold text-brand-charcoal sm:text-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-red sm:h-4 sm:w-4" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-brand-border bg-brand-surface">
              <Image
                src="/images/workshop/yard.jpg"
                alt="Musibau Azeez Nigeria Enterprises workshop yard in Yaba, Lagos with sedans, SUVs and staff buses being serviced"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                <p className="text-xs font-semibold text-white">{siteConfig.address.full}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman & CEO */}
      <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:sticky lg:top-28 lg:max-w-none">
                <div className="relative aspect-[880/960] overflow-hidden rounded-2xl bg-[#E8E2DA]">
                  <Image
                    src="/images/ceo-portrait.jpg"
                    alt="Musibau Adewale Azeez, Founder, Chairman and CEO of Musibau Azeez Nigeria Enterprises"
                    fill
                    sizes="(max-width: 1024px) 384px, 40vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-5 left-4 right-4 rounded-xl border border-brand-border bg-white px-5 py-4 shadow-lg sm:left-6 sm:right-auto">
                  <p className="text-base font-bold text-brand-charcoal">Musibau Adewale Azeez</p>
                  <p className="text-sm font-medium text-brand-red">Founder, Chairman &amp; CEO</p>
                </div>
              </div>
            </div>

            <div className="mt-6 lg:col-span-7 lg:mt-0">
              <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
                Meet Our Chairman &amp; CEO
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                From Panel Beater to Founder of a Lagos Institution
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-slate sm:text-base">
                <p>
                  <strong className="text-brand-charcoal">Musibau Adewale Azeez</strong> is the Founder, Chairman and Chief Executive Officer of {siteConfig.name}. His journey into the automotive industry began in 1992 as a panel beater. Through years of dedication, practical experience and a passion for his craft, he developed extensive expertise in vehicle bodywork and mechanical repairs.
                </p>
                <p>
                  What distinguished him early in his career was his commitment to quality workmanship, fair pricing and honest communication. These principles earned him the confidence of customers and eventually opened doors to corporate partnerships: C&amp;I Leasing in 1999, followed by APM Terminals in 2005.
                </p>
                <p>
                  In 2006, he formally registered {siteConfig.name} with the Corporate Affairs Commission (CAC), establishing the foundation for the business it is today. As Chairman and CEO, he continues to guide the company&apos;s growth, mentor the next generation of automotive technicians and uphold the standards that have shaped the business since its earliest days.
                </p>
              </div>

              <figure className="mt-8 rounded-2xl border-l-4 border-brand-red bg-white p-6 sm:p-7">
                <Quote className="h-7 w-7 text-brand-red" aria-hidden="true" />
                <blockquote className="mt-3 text-base leading-relaxed font-medium text-brand-charcoal italic sm:text-lg">
                  &ldquo;When I started out as a panel beater in 1992, all I had was my hands, my tools and one promise: fix it right and tell the owner the truth. The cars have changed, the tools have changed and our team has grown beyond what I imagined, but that promise is still the first thing every new apprentice learns in this workshop.&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-brand-slate">
                  Musibau Adewale Azeez, Founder, Chairman &amp; CEO
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
            Our Journey
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
            From a Single Toolbox to One of Lagos&apos; Most Trusted Auto Workshops
          </h2>
        </div>

        <ol className="relative mt-10 space-y-8 border-l-2 border-brand-border pl-7 sm:ml-2 sm:pl-10">
          {TIMELINE.map((item, i) => (
            <li key={item.year} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[2.3rem] h-4 w-4 rounded-full border-4 border-white sm:-left-[3.05rem] ${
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
      </section>

      {/* Mission & Vision */}
      <section className="bg-brand-charcoal py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-red/20 text-brand-red-light">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold tracking-tight sm:text-2xl">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                To deliver reliable, professional automotive services through skilled workmanship, accurate diagnostics, transparent pricing and exceptional customer care.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-red/20 text-brand-red-light">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold tracking-tight sm:text-2xl">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                To become one of Nigeria&apos;s most trusted automotive service providers, recognised for quality, integrity, technical excellence and dependable fleet maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
            What We Stand For
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
            Our Core Values
          </h2>
        </div>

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
                  <p className="pt-1 text-sm leading-relaxed text-brand-slate">{val.description}</p>
                ),
              };
            })}
          />
        </div>

        {/* Desktop Grid */}
        <div className="mt-8 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-5">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div key={val.title} className="rounded-xl border border-brand-border bg-white p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-brand-charcoal">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">{val.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vehicles & brands */}
      <section className="border-y border-brand-border bg-brand-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
                What We Work On
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
                From the Family Sedan to the 30-Seater Staff Bus
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
                We proudly support a diverse range of vehicles across every major brand on Nigerian roads. Three decades of corporate and private work means there&apos;s very little we haven&apos;t had on our lifts.
              </p>
            </div>
            <div className="space-y-8 lg:col-span-7">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {VEHICLE_TYPES.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-brand-border bg-white px-4 py-3.5 text-sm font-medium text-brand-charcoal"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
              <div>
                <p className="text-xs font-semibold tracking-wider text-brand-slate uppercase">Brands we service</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {BRANDS.map((brand) => (
                    <li
                      key={brand}
                      className="rounded-full border border-brand-border bg-white px-4 py-1.5 text-sm font-semibold text-brand-charcoal"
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
              Our skilled staff, interns and apprentices come from many fields and backgrounds. Every car gets a specialist, and every customer gets a real person who knows their vehicle&apos;s history.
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
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-xl font-extrabold tracking-tight text-brand-charcoal sm:text-2xl">
            Trusted by Individuals and Corporate Organisations
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-brand-slate sm:text-base">
            Over the years, our commitment to dependable service has earned us relationships with organisations including:
          </p>
          <ul className="mt-7 flex flex-wrap justify-center gap-3">
            {RELATIONSHIPS.map((client) => (
              <li
                key={client}
                className="rounded-xl border border-brand-border bg-white px-5 py-3 text-sm font-bold text-brand-charcoal"
              >
                {client}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-brand-slate sm:text-base">
            Whether we are servicing a family vehicle or maintaining a corporate fleet, we bring the same dedication to quality and accountability.
          </p>
          <Link
            href="/fleet"
            className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:text-brand-red-hover"
          >
            Explore our fleet maintenance programme <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              Why Choose Us?
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              Three Decades of Doing the Job Properly
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
              The same principles that built our founder&apos;s reputation in 1992 still guide every job that rolls into our Yaba workshop.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_US.map((reason) => (
              <li
                key={reason}
                className="flex items-start gap-3 rounded-xl border border-brand-border bg-white p-4 text-sm font-medium text-brand-charcoal"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Experience the MANE Standard */}
      <section className="bg-brand-charcoal py-14 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Experience the {siteConfig.shortName} Standard
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Your vehicle deserves a team that understands its importance. Visit our workshop or contact us to discuss your automotive service needs.
          </p>

          <ul className="mx-auto mt-8 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
            <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Visit</p>
                <a
                  href={siteConfig.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm font-medium text-white hover:underline"
                >
                  {siteConfig.address.full}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Call or WhatsApp</p>
                <a
                  href={`tel:${siteConfig.contact.phoneInternational}`}
                  className="mt-1 block text-sm font-medium text-white hover:underline"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">Workshop Hours</p>
                <p className="mt-1 text-sm font-medium text-white">
                  {workingHours.days}, {workingHours.time}
                </p>
              </div>
            </li>
          </ul>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-3.5">
            <Link
              href="/quote"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover sm:w-auto"
            >
              <Calculator className="h-4 w-4" />
              Get a Service Estimate
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Contact Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={getWhatsAppUrl("Hello MANE, I'd like to discuss a service for my vehicle.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
