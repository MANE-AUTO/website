import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { ARTICLES } from "@/data/articles";
import { CORE_SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/quote",
    "/fleet",
    "/articles",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency:
      route === "" || route === "/articles"
        ? ("weekly" as const)
        : route === "/privacy" || route === "/terms"
        ? ("yearly" as const)
        : ("monthly" as const),
    priority:
      route === ""
        ? 1.0
        : route === "/services" || route === "/quote"
        ? 0.9
        : route === "/privacy" || route === "/terms"
        ? 0.3
        : 0.8,
  }));

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${siteConfig.url}/articles/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const serviceRoutes = CORE_SERVICES.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
