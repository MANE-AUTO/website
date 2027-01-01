import { siteConfig } from "@/config/site";
import type { Article } from "@/data/articles";

export function ArticleSchema({ article }: { article: Article }) {
  const publisher = {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    url: siteConfig.url,
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `${siteConfig.url}/images/og-image.jpg`,
    datePublished: article.datePublished,
    mainEntityOfPage: `${siteConfig.url}/articles/${article.slug}`,
    author: publisher,
    publisher,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
