import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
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
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <AutoRepairSchema />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
