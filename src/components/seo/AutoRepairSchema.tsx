import { siteConfig } from "@/config/site";
import { CORE_SERVICES } from "@/data/services";

export function AutoRepairSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    image: `${siteConfig.url}/images/workshop/workshop-yard.jpg`,
    logo: `${siteConfig.url}/images/logo.jpg`,
    foundingDate: String(siteConfig.foundedYear),
    hasMap: siteConfig.address.googleMapsUrl,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneInternational,
    email: siteConfig.contact.fleetEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.area,
      addressRegion: siteConfig.address.city,
      addressCountry: "NG",
    },
    areaServed: ["Yaba", "Ebute Metta", "Surulere", "Lagos Mainland", "Lagos"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: siteConfig.hours[0].opens,
        closes: siteConfig.hours[0].closes,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Auto Repair & Fleet Maintenance Services",
      itemListElement: CORE_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          url: `${siteConfig.url}/services/${service.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
