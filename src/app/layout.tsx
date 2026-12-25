import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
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
      </body>
    </html>
  );
}
