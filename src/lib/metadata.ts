import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Route path starting with "/", used for the canonical and share URLs */
  path: string;
  /** Set for articles, e.g. "2026-12" */
  publishedTime?: string;
}

/**
 * Builds page metadata with its own canonical URL and share preview.
 * Next.js replaces (not merges) the root layout's openGraph and twitter
 * objects, so the full objects are repeated here.
 */
export function pageMetadata({
  title,
  description,
  path,
  publishedTime,
}: PageMetadataOptions): Metadata {
  const shareTitle = `${title} | ${siteConfig.shortName} Auto Workshop`;
  const shared = {
    locale: "en_NG",
    url: path,
    siteName: siteConfig.name,
    title: shareTitle,
    description,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Auto Repair & Fleet Maintenance in Yaba, Lagos`,
      },
    ],
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: ["/images/og-image.jpg"],
    },
  };
}
