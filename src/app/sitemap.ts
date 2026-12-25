import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { ARTICLES } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/quote",
    "/fleet",
    "/articles",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/articles" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/services" || route === "/quote" ? 0.9 : 0.8,
  }));

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${siteConfig.url}/articles/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
