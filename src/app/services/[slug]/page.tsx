import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { getArticleBySlug } from "@/data/articles";
import { SERVICE_DETAILS } from "@/data/service-details";
import { CORE_SERVICES, getServiceBySlug } from "@/data/services";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { pageMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CORE_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  const detail = SERVICE_DETAILS[service.id];
  return pageMetadata({
    title: detail.metaTitle,
    description: detail.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const detail = SERVICE_DETAILS[service.id];
  const article = detail.relatedArticle
    ? getArticleBySlug(detail.relatedArticle)
    : undefined;
  const otherServices = CORE_SERVICES.filter((item) => item.id !== service.id);
  const waUrl = getWhatsAppUrl(
    `Hello MANE, I'd like to inquire about ${service.title} for my vehicle.`
  );

  const steps = [
    { title: "Inspect", body: detail.inspection },
    {
      title: "Explain and estimate",
      body: "We tell you what we found and give you an itemized estimate, including your parts options.",
    },
    {
      title: "You approve",
      body: "No repair or parts replacement starts until you say yes, in person or on WhatsApp.",
    },
    {
      title: "Repair and hand over",
      body: "We carry out the approved work and let you know when your vehicle is ready.",
    },
  ];

  const actions = (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
      >
        <MessageCircle className="h-4 w-4" />
        Inquire on WhatsApp
      </a>
      {detail.hasEstimate ? (
        <Link
          href="/quote"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <Calculator className="h-4 w-4" />
          Get Estimate
        </Link>
      ) : (
        <a
          href={`tel:${siteConfig.contact.phoneInternational}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <Phone className="h-4 w-4" />
          Call {siteConfig.contact.phoneDisplay}
        </a>
      )}
    </div>
  );

  return (
    <div className="bg-white">
      <ServiceSchema service={service} description={detail.metaDescription} />

      <section className="bg-brand-charcoal py-12 text-white sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All services
          </Link>
          <div className="mt-5 flex items-center gap-4">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-red/20 text-brand-red-light sm:inline-flex">
              <ServiceIcon name={service.iconName} className="h-7 w-7" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {service.title}
            </h1>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg">
            {detail.intro}
          </p>
          <div className="mt-7">{actions}</div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-brand-border p-6">
            <h2 className="text-xl font-bold text-brand-charcoal">What We Do</h2>
            <ul className="mt-4 space-y-2.5">
              {service.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-brand-charcoal">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand-red" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-brand-border bg-brand-surface p-6">
            <h2 className="text-xl font-bold text-brand-charcoal">When to Bring It In</h2>
            <ul className="mt-4 space-y-2.5">
              {detail.warningSigns.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-brand-charcoal">
                  <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-brand-red" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal">
            How It Works
          </h2>
          <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-red text-sm font-bold text-white"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-brand-charcoal">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-slate">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-charcoal">
            Good to Know
          </h2>
          <ul className="mt-4 max-w-3xl list-disc space-y-2.5 pl-5 leading-relaxed text-brand-slate">
            {detail.goodToKnow.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {article && (
            <Link
              href={`/articles/${article.slug}`}
              className="mt-5 inline-flex items-start gap-1.5 text-sm font-semibold text-brand-red hover:underline"
            >
              Read: {article.title}
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" />
            </Link>
          )}
        </section>

        <section className="mt-12 border-t border-brand-border pt-10">
          <h2 className="text-lg font-bold text-brand-charcoal">Other Services</h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {otherServices.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/services/${item.slug}`}
                  className="inline-block rounded-lg border border-brand-border bg-brand-surface px-4 py-2.5 text-sm font-semibold text-brand-charcoal transition hover:border-brand-red/40"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
