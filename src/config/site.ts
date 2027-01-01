export const siteConfig = {
  name: "Musibau Azeez Nigeria Enterprises",
  shortName: "MANE",
  rcNumber: "RC – 9326776",
  foundedYear: 1992,
  tagline: "Reliable Auto Diagnostics, Servicing & Fleet Maintenance in Lagos",
  description:
    "Full-service auto repair workshop in Yaba, Lagos providing computer fault scanning, routine servicing, AC repair, mechanical overhauls, and corporate fleet maintenance.",
  url: "https://musibauazeez.com.ng", // TODO: Replace with your registered domain
  contact: {
    phoneDisplay: "0803 300 1735",
    phoneInternational: "+2348033001735",
    whatsappNumber: "2348033001735", // Digits only for wa.me links
    fleetEmail: "workshopadmin@musibauazeez.com.ng", // TODO: Replace with your custom domain email
  },
  address: {
    street: "32 Imam Raimi Street, Makoko",
    area: "Yaba",
    city: "Lagos",
    country: "Nigeria",
    full: "32 Imam Raimi Street, Makoko, Yaba, Lagos, Nigeria",
    googleMapsUrl: "https://maps.app.goo.gl/Cga7oF81LdzVimZq7",
    googlePlaceId: "ChIJT6Xo6RqNOxARmJJG9twt6L4",
  },
  hours: [
    {
      days: "Monday – Saturday",
      shortDays: "Mon – Sat",
      time: "8:00 AM – 6:00 PM",
      // 24-hour values for search engines; keep in step with `time`
      opens: "08:00",
      closes: "18:00",
    },
    { days: "Sunday", time: "Closed" },
  ],
  corporateClients: [
    "APM Terminals",
    "C&I Leasing Nigeria",
    "Dubri Oil",
    "Maersk Nigeria Ltd",
    "PZ Cussons",
    "UTL Trustees",
  ],
} as const;

/**
 * Generates a pre-filled WhatsApp Business link.
 */
export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}
