import { siteConfig } from "@/config/site";
import type { ServiceItem } from "@/data/services";

export function ServiceSchema({
  service,
  description,
}: {
  service: ServiceItem;
  description: string;
}) {
  const url = `${siteConfig.url}/services/${service.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description,
        url,
        areaServed: "Lagos",
        provider: { "@id": `${siteConfig.url}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Services", item: `${siteConfig.url}/services` },
          { "@type": "ListItem", position: 2, name: service.title, item: url },
        ],
      },
    ],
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
