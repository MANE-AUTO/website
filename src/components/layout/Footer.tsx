import { cacheLife } from "next/cache";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { MobileAccordion } from "@/components/ui/MobileAccordion";

/** Cached so the year stays current without making every page dynamic. */
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="bg-brand-charcoal text-gray-300">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:pt-14 lg:px-8">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-white">
              {siteConfig.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Full-service auto repair workshop in Yaba, Lagos delivering accurate computer diagnostics, routine servicing, mechanical repairs, and corporate fleet maintenance.
            </p>
            <a
              href={getWhatsAppUrl("Hello MANE, I'd like to inquire about auto repair services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* Mobile Collapsible Footer Sections */}
          <MobileAccordion
            variant="dark"
            items={[
              {
                id: "footer-links",
                title: "Quick Links",
                content: (
                  <ul className="space-y-2.5 pt-1 text-sm">
                    <li>
                      <Link href="/services" className="transition hover:text-white">
                        Workshop Services
                      </Link>
                    </li>
                    <li>
                      <Link href="/quote" className="transition hover:text-white">
                        Pre-Visit Quote & Triage
                      </Link>
                    </li>
                    <li>
                      <Link href="/fleet" className="transition hover:text-white">
                        Corporate & Fleet Services
                      </Link>
                    </li>
                    <li>
                      <Link href="/articles" className="transition hover:text-white">
                        Articles & Guides
                      </Link>
                    </li>
                    <li>
                      <Link href="/about" className="transition hover:text-white">
                        About Our Workshop
                      </Link>
                    </li>
                    <li>
                      <Link href="/contact" className="transition hover:text-white">
                        Contact & Directions
                      </Link>
                    </li>
                  </ul>
                ),
              },
              {
                id: "footer-hours",
                title: "Workshop Hours",
                content: (
                  <ul className="space-y-2.5 pt-1 text-sm">
                    {siteConfig.hours.map((item) => (
                      <li key={item.days} className="flex items-start gap-2.5">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                        <div>
                          <span className="block font-medium text-white">{item.days}</span>
                          <span className="text-gray-400">{item.time}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                id: "footer-contact",
                title: "Visit or Reach Us",
                content: (
                  <ul className="space-y-3 pt-1 text-sm">
                    <li className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                      <div>
                        <p>{siteConfig.address.full}</p>
                        <a
                          href={siteConfig.address.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-brand-red-light hover:underline"
                        >
                          Open in Google Maps
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-brand-red-light" />
                      <a
                        href={`tel:${siteConfig.contact.phoneInternational}`}
                        className="transition hover:text-white"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-brand-red-light" />
                      <a
                        href={`mailto:${siteConfig.contact.fleetEmail}`}
                        className="min-w-0 break-words transition hover:text-white"
                      >
                        {siteConfig.contact.fleetEmail.split("@")[0]}@<wbr />
                        {siteConfig.contact.fleetEmail.split("@")[1]}
                      </a>
                    </li>
                  </ul>
                ),
              },
            ]}
          />

          {/* Quick Links (Desktop) */}
          <div className="hidden md:block">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="transition hover:text-white">
                  Workshop Services
                </Link>
              </li>
              <li>
                <Link href="/quote" className="transition hover:text-white">
                  Pre-Visit Quote & Triage
                </Link>
              </li>
              <li>
                <Link href="/fleet" className="transition hover:text-white">
                  Corporate & Fleet Services
                </Link>
              </li>
              <li>
                <Link href="/articles" className="transition hover:text-white">
                  Articles & Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Our Workshop
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours (Desktop) */}
          <div className="hidden md:block">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Workshop Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.hours.map((item) => (
                <li key={item.days} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                  <div>
                    <span className="block font-medium text-white">{item.days}</span>
                    <span className="text-gray-400">{item.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location (Strict NAP, Desktop) */}
          <div className="hidden md:block">
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase">
              Visit or Reach Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                <div>
                  <p>{siteConfig.address.full}</p>
                  <a
                    href={siteConfig.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-brand-red-light hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-red-light" />
                <a
                  href={`tel:${siteConfig.contact.phoneInternational}`}
                  className="transition hover:text-white"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-red-light" />
                <a
                  href={`mailto:${siteConfig.contact.fleetEmail}`}
                  className="min-w-0 break-words transition hover:text-white"
                >
                  {siteConfig.contact.fleetEmail.split("@")[0]}@<wbr />
                  {siteConfig.contact.fleetEmail.split("@")[1]}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gray-800 pt-6 text-center text-xs text-gray-400 sm:mt-12 sm:flex-row sm:gap-4 sm:text-left">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true">•</span>
            <Link href="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
