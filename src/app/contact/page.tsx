import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Workshop Directions | Yaba, Lagos",
  description:
    "Visit Musibau Azeez Nigeria Enterprises at 32 Imam Raimi Street, Makoko, Yaba, Lagos. Call 0803 300 1735 or chat on WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const waUrl = getWhatsAppUrl(
    "Hello MANE, I'd like directions or to book a time to bring my vehicle to the Yaba workshop."
  );

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-charcoal py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Contact & Directions
          </h1>
          <p className="mt-3 max-w-2xl text-gray-300">
            Reach our Yaba workshop by phone, WhatsApp, or email—or drive straight in during business hours.
          </p>
        </div>
      </section>

      {/* Contact Details + Map */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Contact Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-brand-border bg-brand-surface p-6">
              <h2 className="text-lg font-bold text-brand-charcoal">
                Workshop Location
              </h2>
              <div className="mt-4 flex items-start gap-3 text-sm text-brand-slate">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                <div>
                  <p className="font-semibold text-brand-charcoal">
                    {siteConfig.name}
                  </p>
                  <p className="mt-1">{siteConfig.address.full}</p>
                  <a
                    href={siteConfig.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-brand-border bg-white p-6 space-y-4">
              <h2 className="text-lg font-bold text-brand-charcoal">
                Direct Lines
              </h2>

              <a
                href={`tel:${siteConfig.contact.phoneInternational}`}
                className="flex items-center gap-3 rounded-lg border border-brand-border p-3.5 text-sm transition hover:border-brand-red/40 hover:bg-brand-surface"
              >
                <Phone className="h-5 w-5 text-brand-red" />
                <div>
                  <span className="block text-xs text-brand-slate">Call Workshop</span>
                  <span className="font-bold text-brand-charcoal">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border border-brand-border p-3.5 text-sm transition hover:border-[#25D366] hover:bg-brand-surface"
              >
                <MessageCircle className="h-5 w-5 text-[#25D366]" />
                <div>
                  <span className="block text-xs text-brand-slate">WhatsApp Business</span>
                  <span className="font-bold text-brand-charcoal">
                    Chat with a Service Advisor
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.contact.fleetEmail}`}
                className="flex items-center gap-3 rounded-lg border border-brand-border p-3.5 text-sm transition hover:border-brand-red/40 hover:bg-brand-surface"
              >
                <Mail className="h-5 w-5 text-brand-red" />
                <div>
                  <span className="block text-xs text-brand-slate">Corporate & Fleet Email</span>
                  <span className="font-bold text-brand-charcoal">
                    {siteConfig.contact.fleetEmail}
                  </span>
                </div>
              </a>
            </div>

            <div className="rounded-xl border border-brand-border bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-brand-charcoal">
                <Clock className="h-5 w-5 text-brand-red" />
                Opening Hours
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.hours.map((item) => (
                  <li
                    key={item.days}
                    className="flex items-center justify-between border-b border-brand-border/60 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-brand-charcoal">{item.days}</span>
                    <span className="text-brand-slate">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[420px] overflow-hidden rounded-2xl border border-brand-border bg-brand-surface">
              <iframe
                title="Musibau Azeez Nigeria Enterprises Map Location"
                src="https://www.google.com/maps?q=32+Imam+Raimi+Street,+Makoko,+Yaba,+Lagos&output=embed"
                className="h-full min-h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
