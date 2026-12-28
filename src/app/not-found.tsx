import Link from "next/link";
import { Home, Calculator, MessageCircle, Wrench, ArrowRight } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";

export default function NotFound() {
  const waUrl = getWhatsAppUrl(
    "Hello MANE, I couldn't find a page on your website and I need help with my vehicle."
  );

  return (
    <section className="flex flex-1 items-center justify-center bg-brand-surface/50 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto w-full max-w-xl rounded-2xl border border-brand-border bg-white p-6 text-center shadow-xs sm:p-10">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red">
          <Wrench className="h-7 w-7" />
        </div>

        <p className="mt-5 text-xs font-bold tracking-[0.2em] text-brand-red uppercase">
          Error 404
        </p>

        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
          Looks like you took a wrong turn
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-slate sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get you back on the road.
        </p>

        {/* Primary Recovery CTAs */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-hover sm:w-auto"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>

          <Link
            href="/quote"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-brand-border bg-white px-5 py-3 text-sm font-semibold text-brand-charcoal transition hover:bg-brand-surface sm:w-auto"
          >
            <Calculator className="h-4 w-4 text-brand-red" />
            Get Pre-Visit Estimate
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-8 border-t border-brand-border pt-6">
          <p className="text-xs font-semibold tracking-wider text-brand-slate uppercase">
            Or jump straight to
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 font-medium text-brand-charcoal transition hover:text-brand-red"
            >
              Services <ArrowRight className="h-3.5 w-3.5 text-brand-red" />
            </Link>
            <Link
              href="/fleet"
              className="inline-flex items-center gap-1 font-medium text-brand-charcoal transition hover:text-brand-red"
            >
              Corporate Fleets <ArrowRight className="h-3.5 w-3.5 text-brand-red" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-medium text-brand-charcoal transition hover:text-brand-red"
            >
              Contact & Map <ArrowRight className="h-3.5 w-3.5 text-brand-red" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-brand-charcoal transition hover:text-[#25D366]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
