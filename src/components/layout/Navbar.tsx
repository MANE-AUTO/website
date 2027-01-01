"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MapPin, Calculator } from "lucide-react";
import { siteConfig } from "@/config/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/fleet", label: "Corporate Fleets" },
  { href: "/articles", label: "Articles" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-border bg-white/95 backdrop-blur">
      {/* Top Utility Bar (Desktop) */}
      <div className="hidden bg-brand-charcoal text-xs text-gray-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5 text-brand-red-light" />
              <span>{siteConfig.address.street}, {siteConfig.address.area}, {siteConfig.address.city}</span>
            </a>
            <span className="text-gray-500">|</span>
            <span>{siteConfig.hours[0].shortDays}: {siteConfig.hours[0].time}</span>
          </div>
          <a
            href={`tel:${siteConfig.contact.phoneInternational}`}
            className="flex items-center gap-1.5 font-medium text-white transition hover:text-brand-red-light"
          >
            <Phone className="h-3.5 w-3.5 text-brand-red-light" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-18 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/images/logo-icon.png"
            alt={`${siteConfig.name} Logo`}
            width={48}
            height={48}
            className="h-9 w-auto shrink-0 object-contain sm:h-11"
            priority
          />

          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-extrabold tracking-tight text-brand-charcoal sm:text-base">
              MUSIBAU AZEEZ
            </span>
            <span className="block truncate text-[10px] font-semibold tracking-wider text-brand-red uppercase sm:text-[11px]">
              Nigeria Enterprises
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  isActive
                    ? "text-brand-red font-semibold"
                    : "text-brand-charcoal hover:text-brand-red"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-hover"
          >
            <Calculator className="h-4 w-4" />
            Get Estimate
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-brand-charcoal hover:bg-brand-surface lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-brand-border bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition ${
                    isActive
                      ? "bg-brand-surface text-brand-red font-semibold"
                      : "text-brand-charcoal hover:bg-brand-surface"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-brand-border pt-4">
            <Link
              href="/quote"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
            >
              <Calculator className="h-4 w-4" />
              Get Pre-Visit Estimate
            </Link>
            <a
              href={`tel:${siteConfig.contact.phoneInternational}`}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-brand-border px-4 py-2.5 text-sm font-semibold text-brand-charcoal transition hover:bg-brand-surface"
            >
              <Phone className="h-4 w-4 text-brand-red" />
              Call {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
