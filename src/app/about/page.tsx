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
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us | Our Story Since 1992",
  description:
    "Built on craftsmanship, trusted for generations. Meet Founder, Chairman & CEO Musibau Adewale Azeez and discover how Musibau Azeez Nigeria Enterprises (CAC RC 9326776) grew from a panel beater's toolbox in 1992 into a 40+ strong auto workshop in Yaba, Lagos.",
  path: "/about",
});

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
    body: `Musibau Azeez Nigeria Enterprises is first registered with the Corporate Affairs Commission, beginning a new chapter of structured business growth with a team of 11. In 2026, the business is re-registered on the Commission’s new system under ${siteConfig.rcNumber}.`,
  },
  {
    year: "Today",
    title: "A Growing Automotive Institution",
    body: "With over 40 team members and experience serving more than 15 major companies, MANE continues to support motorists and corporate fleets across Lagos—growing from about 50 vehicles a year at the start to close to 1,000 repairs and services in 2026 alone.",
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
      {/* 1. Hero & Stats Strip */}
      <section className="bg-brand-charcoal py-12 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold tracking-wider text-brand-red-light uppercase">
            Our Story
          </span>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-[1.1]">
            Built on Craftsmanship. Trusted for Generations.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:mt-5 sm:text-lg">
            Every great business begins with a purpose. Ours began in 1992 with a skilled craftsman, a set of tools, and a commitment to fixing vehicles with honesty and precision.
          </p>
          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
            Today, <strong className="font-semibold text-white">{siteConfig.name} ({siteConfig.shortName})</strong> is a full-service automotive workshop in Yaba, Lagos, trusted by individual motorists and leading companies across Nigeria.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-gray-200 sm:mt-7 sm:text-sm">
            <BadgeCheck className="h-4 w-4 shrink-0 text-brand-red-light" aria-hidden="true" />
            CAC Registered Business <span className="text-gray-500" aria-hidden="true">|</span> {siteConfig.rcNumber}
          </div>
        </div>
      </section>

      <section className="border-b border-brand-border bg-brand-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-brand-border lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-brand-surface px-4 py-6 text-center sm:py-8">
              <p className="text-2xl font-extrabold tracking-tight text-brand-red tabular-nums sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-brand-slate sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Founder Spotlight */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative aspect-[880/960] overflow-hidden rounded-2xl bg-[#E8E2DA]">
                <Image
                  src="/images/ceo-portrait.jpg"
                  alt="Musibau Adewale Azeez, Founder, Chairman and CEO of Musibau Azeez Nigeria Enterprises"
                  fill
                  preload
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
                <strong className="text-brand-charcoal">Musibau Adewale Azeez</strong> is the Founder, Chairman and Chief Executive Officer of {siteConfig.name}. Starting out as a panel beater in 1992, he built deep, hands-on expertise across both vehicle bodywork and mechanical repairs.
              </p>
              <p>
                What distinguished him from the start—and opened doors to major corporate fleet partnerships—was simple: quality workmanship, fair pricing and honest communication. Today, he continues to guide the company&apos;s growth, mentor the next generation of technicians and uphold the standards that shaped {siteConfig.shortName} from day one.
              </p>
            </div>

            <figure className="mt-7 rounded-2xl border-l-4 border-brand-red bg-brand-surface p-5 sm:mt-8 sm:p-7">
              <Quote className="h-6 w-6 text-brand-red sm:h-7 sm:w-7" aria-hidden="true" />
              <blockquote className="mt-2.5 text-sm leading-relaxed font-medium text-brand-charcoal italic sm:mt-3 sm:text-lg">
                &ldquo;When I started out as a panel beater in 1992, all I had was my hands, my tools and one promise: fix it right and tell the owner the truth. The cars have changed, the tools have changed and our team has grown beyond what I imagined, but that promise is still the first thing every new apprentice learns in this workshop.&rdquo;
              </blockquote>
              <figcaption className="mt-3.5 text-xs font-semibold text-brand-slate sm:mt-4 sm:text-sm">
                Musibau Adewale Azeez, Founder, Chairman &amp; CEO
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Our Journey Timeline */}
      <section className="border-y border-brand-border bg-brand-surface py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              Our Journey
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              From a Single Toolbox to One of Lagos&apos; Most Trusted Auto Workshops
            </h2>
          </div>

          {/* Mobile Accordion */}
          <div className="mt-6 sm:hidden">
            <MobileAccordion
              hideAbove="sm"
              defaultOpenId={TIMELINE[0].year}
              items={TIMELINE.map((item) => ({
                id: item.year,
                title: `${item.year} — ${item.title}`,
                content: (
                  <p className="pt-1 text-sm leading-relaxed text-brand-slate">{item.body}</p>
                ),
              }))}
            />
          </div>

          {/* Desktop Timeline */}
          <ol className="relative mt-10 hidden space-y-8 border-l-2 border-brand-border pl-10 sm:ml-2 sm:block">
            {TIMELINE.map((item, i) => (
              <li key={item.year} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[3.05rem] h-4 w-4 rounded-full border-4 border-brand-surface ${
                    i === TIMELINE.length - 1 ? "bg-brand-red ring-4 ring-brand-red/20" : "bg-brand-charcoal"
                  }`}
                />
                <p className="text-sm font-extrabold tracking-wide text-brand-red">{item.year}</p>
                <h3 className="mt-1 text-lg font-bold text-brand-charcoal">{item.title}</h3>
                <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-brand-slate">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. The Workshop, Capabilities, Team & Vehicles */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        {/* Top: Legacy + Yard Photo */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              About {siteConfig.shortName}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              A Legacy of Excellence in Automotive Care
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-slate sm:text-base">
              {siteConfig.name} was built around a simple belief: every vehicle deserves professional attention, and every customer deserves a service they can trust. From a team of 11 in 2006, we have grown into a multidisciplinary workshop of over 40 staff, interns and apprentices combining hands-on skill with modern diagnostics.
            </p>

            <p className="mt-6 text-xs font-semibold tracking-wider text-brand-slate uppercase">
              Full-Service Capabilities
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
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-brand-border bg-brand-surface sm:aspect-[4/3]">
              <Image
                src="/images/workshop/yard.jpg"
                alt="Musibau Azeez Nigeria Enterprises workshop yard in Yaba, Lagos with sedans, SUVs and staff buses being serviced"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3.5 sm:p-4">
                <p className="text-xs font-semibold text-white">{siteConfig.address.full}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle: Our 40+ People & Departments */}
        <div className="mt-12 border-t border-brand-border pt-10 sm:mt-16 sm:pt-14">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
                Our People
              </span>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-brand-charcoal sm:text-2xl">
                Specialists in Every Bay &amp; Behind the Desk
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-slate">
                Every vehicle gets a dedicated specialist, and every customer gets a real person who knows their vehicle&apos;s service history.
              </p>
              <div className="mt-5 rounded-xl border border-dashed border-brand-red/40 bg-brand-red/5 p-4 sm:p-5">
                <p className="text-sm font-bold text-brand-charcoal">We&apos;re still growing.</p>
                <p className="mt-1 text-xs leading-relaxed text-brand-slate sm:text-sm">
                  Skilled technician, eager apprentice or office professional? We&apos;d love to hear from you.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold sm:text-sm">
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

            {/* Mobile Accordion for Team Departments */}
            <div className="sm:hidden">
              <MobileAccordion
                hideAbove="sm"
                defaultOpenId={TEAM[0].group}
                items={TEAM.map((team) => ({
                  id: team.group,
                  title: team.group,
                  subtitle: `${team.roles.length} specialist roles`,
                  content: (
                    <ul className="space-y-2.5 pt-2">
                      {team.roles.map(({ icon: Icon, label }) => (
                        <li key={label} className="flex items-center gap-3 text-sm text-brand-slate">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-surface">
                            <Icon className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                          </span>
                          {label}
                        </li>
                      ))}
                    </ul>
                  ),
                }))}
              />
            </div>

            {/* Desktop Grid for Team Departments */}
            <div className="hidden gap-6 sm:grid sm:grid-cols-2 lg:col-span-7">
              {TEAM.map((team) => (
                <div key={team.group} className="rounded-2xl border border-brand-border bg-brand-surface p-6">
                  <h4 className="text-base font-bold text-brand-charcoal">{team.group}</h4>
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
        </div>

        {/* Bottom: Compact Vehicles & Brands Strip */}
        <div className="mt-10 rounded-2xl border border-brand-border bg-brand-surface p-5 sm:mt-14 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-brand-red uppercase">
                Vehicles &amp; Brands We Service
              </p>
              <h3 className="mt-1.5 text-lg font-extrabold text-brand-charcoal sm:text-xl">
                From Family Sedans to 30-Seater Staff Buses
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {VEHICLE_TYPES.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 rounded-lg border border-brand-border bg-white px-3 py-2 text-xs font-medium text-brand-charcoal sm:text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-brand-border pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-xs font-semibold tracking-wider text-brand-slate uppercase">
                Major Brands Supported
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {BRANDS.map((brand) => (
                  <li
                    key={brand}
                    className="rounded-full border border-brand-border bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-charcoal sm:text-sm"
                  >
                    {brand}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mission, Vision & Core Values */}
      <section className="bg-brand-charcoal py-12 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand-red-light uppercase">
              What Drives Us
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Our Mission, Vision &amp; Core Values
            </h2>
          </div>

          {/* Mission & Vision */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-red/20 text-brand-red-light">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold tracking-tight sm:text-xl">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300 sm:text-base">
                To deliver reliable, professional automotive services through skilled workmanship, accurate diagnostics, transparent pricing and exceptional customer care.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-red/20 text-brand-red-light">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold tracking-tight sm:text-xl">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300 sm:text-base">
                To become one of Nigeria&apos;s most trusted automotive service providers, recognised for quality, integrity, technical excellence and dependable fleet maintenance.
              </p>
            </div>
          </div>

          {/* Core Values: Mobile Accordion */}
          <div className="mt-6 sm:hidden">
            <MobileAccordion
              variant="dark"
              hideAbove="sm"
              defaultOpenId={CORE_VALUES[0].title}
              items={CORE_VALUES.map((val) => {
                const Icon = val.icon;
                return {
                  id: val.title,
                  title: val.title,
                  icon: <Icon className="h-4 w-4 text-brand-red-light" />,
                  content: (
                    <p className="pt-1 text-sm leading-relaxed text-gray-300">{val.description}</p>
                  ),
                };
              })}
            />
          </div>

          {/* Core Values: Balanced 3 + 2 Desktop Grid */}
          <div className="mt-6 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-6">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              const colSpanClass = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";
              return (
                <div
                  key={val.title}
                  className={`rounded-xl border border-white/10 bg-white/[0.03] p-6 ${colSpanClass}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-red/20 text-brand-red-light">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-white">{val.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Trusted Organisations & Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Trusted Organisations */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
              Trusted Across Lagos
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
              Trusted by Individuals &amp; Corporate Organisations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:text-base">
              Whether we are servicing a family car or maintaining a corporate fleet, we bring the same dedication to quality and accountability.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {siteConfig.corporateClients.map((client) => (
                <li
                  key={client}
                  className="rounded-lg border border-brand-border bg-brand-surface px-3.5 py-2 text-xs font-bold text-brand-charcoal sm:text-sm"
                >
                  {client}
                </li>
              ))}
            </ul>
            <Link
              href="/fleet"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:text-brand-red-hover"
            >
              Explore our fleet maintenance programme <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right: Why Choose Us Checklist */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-brand-slate uppercase">
              Why Choose {siteConfig.shortName}?
            </p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
              {WHY_CHOOSE_US.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2.5 rounded-xl border border-brand-border bg-white p-3.5 text-sm font-medium text-brand-charcoal sm:p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Experience the MANE Standard */}
      <section className="bg-brand-charcoal py-12 text-white sm:py-18">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Experience the {siteConfig.shortName} Standard
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Your vehicle deserves a team that understands its importance. Visit our workshop or contact us to discuss your automotive service needs.
          </p>

          <ul className="mx-auto mt-7 grid max-w-3xl gap-3 text-left sm:mt-8 sm:grid-cols-3">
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

          <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-3.5">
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
