import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { LeadTracker } from "@/components/analytics/LeadTracker";
import { AutoRepairSchema } from "@/components/seo/AutoRepairSchema";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Auto Repair & Fleet Maintenance in Yaba, Lagos`,
    template: `%s | ${siteConfig.shortName} Auto Workshop`,
  },
  description: siteConfig.description,
  keywords: [
    "auto repair workshop Yaba Lagos",
    "car mechanic Lagos Mainland",
    "computer car diagnostics Lagos",
    "auto AC repair Yaba",
    "corporate fleet maintenance Nigeria",
    "Musibau Azeez Nigeria Enterprises",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Auto Repair & Fleet Maintenance in Lagos`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Auto Repair & Fleet Maintenance in Yaba, Lagos`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Auto Repair & Fleet Maintenance in Lagos`,
    description: siteConfig.description,
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-charcoal"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <AutoRepairSchema />
        {gaId && (
          <>
            <GoogleAnalytics gaId={gaId} />
            <LeadTracker />
          </>
        )}
      </body>
    </html>
  );
}
