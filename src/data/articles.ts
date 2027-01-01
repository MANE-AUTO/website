export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: "Driver Guides" | "Fleet Management" | "Workshop News";
  /** Display date */
  publishedAt: string;
  /** ISO 8601 date for search engines; year-month is valid */
  datePublished: string;
  readTime: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const ARTICLES: Article[] = [
  {
    slug: "why-car-ac-stops-cooling-in-lagos-traffic",
    title: "Why Your Car AC Blows Warm Air in Lagos Traffic (And How to Fix It)",
    excerpt:
      "If your AC cools fine on Third Mainland Bridge but turns warm in standstill traffic, topping up gas alone won't solve it. Here are the 4 real culprits.",
    category: "Driver Guides",
    publishedAt: "December 2026",
    datePublished: "2026-12",
    readTime: "4 min read",
    sections: [
      {
        heading: "Why Moving vs. Idling Makes a Difference",
        body: [
          "When you're cruising at 60–80 km/h, natural airflow cools the AC condenser at the front of your car. The moment you hit standstill Lagos traffic, your cooling system relies 100% on your radiator/condenser fan and healthy compressor pressure.",
          "Repeatedly paying for 'gas top-ups' without checking for leaks or weak fans only masks the symptom and can burn out your compressor.",
        ],
      },
      {
        heading: "The 4 Most Common Causes",
        body: [
          "1. Weak or failing condenser fan: If the fan spins slowly or cuts out intermittently, head pressure spikes in traffic and the AC shuts off to protect itself.",
          "2. Blocked condenser fins: Lagos road dust and debris clog the front condenser, preventing heat from escaping.",
          "3. Micro-leaks in hoses or O-rings: A slow leak drops refrigerant pressure just enough that cooling fails at low engine RPM.",
          "4. Worn compressor valve or clutch: As compressors age, they lose efficiency at idle and only compress properly at higher revs.",
        ],
      },
      {
        heading: "What a Proper AC Diagnostic Checks",
        body: [
          "At Musibau Azeez Nigeria Enterprises, we run a high/low-side pressure gauge test, check fan relay speeds, and inspect for UV/nitrogen leaks before recommending a regas or part replacement.",
        ],
      },
    ],
  },
  {
    slug: "preventive-maintenance-checklist-lagos-corporate-fleets",
    title: "A Practical Preventive Maintenance Checklist for Lagos Corporate Fleets",
    excerpt:
      "Unplanned roadside breakdowns cost more in lost staff hours than the repair itself. Here is how leading Lagos fleets keep downtime close to zero.",
    category: "Fleet Management",
    publishedAt: "December 2026",
    datePublished: "2026-12",
    readTime: "5 min read",
    sections: [
      {
        heading: "Shift From Reactive Repairs to Scheduled Intervals",
        body: [
          "In Lagos operating conditions—heavy stop-and-go traffic, high ambient heat, and rough road sections—standard overseas service intervals are often too long. Waiting until a driver reports a warning light almost always leads to higher parts bills.",
        ],
      },
      {
        heading: "Core 5,000 km / Quarterly Fleet Checks",
        body: [
          "• Engine oil, oil filter, and air filter replacement using consistent manufacturer-spec grades.",
          "• Brake pad thickness, rotor condition, and brake fluid moisture inspection.",
          "• Suspension bushings, ball joints, and shock absorber leak checks.",
          "• Battery load testing and alternator charging output verification.",
          "• Full OBD-II computer fault scan to catch silent sensor errors before they trigger limp mode.",
        ],
      },
      {
        heading: "Documented History Protects Resale Value",
        body: [
          "Every corporate vehicle serviced at our Yaba workshop receives itemized digital/printed estimates and documented maintenance logs—making fleet auditing and vendor approvals straightforward.",
        ],
      },
    ],
  },
  {
    slug: "5-signs-your-brake-pads-need-immediate-attention",
    title: "5 Warning Signs Your Brake Pads Are Due Before They Damage Your Rotors",
    excerpt:
      "Replacing brake pads on time is routine and affordable. Waiting until metal grinds on metal turns a simple job into a full rotor replacement.",
    category: "Driver Guides",
    publishedAt: "December 2026",
    datePublished: "2026-12",
    readTime: "3 min read",
    sections: [
      {
        heading: "Don't Ignore Early Audio & Pedal Cues",
        body: [
          "1. High-pitched squealing: Built-in metal wear indicators are designed to warn you before the pad material runs out.",
          "2. Deep grinding noise: This means the friction material is completely gone and steel is chewing into your brake disc.",
          "3. Steering wheel vibration under braking: Often caused by warped rotors from overheating in traffic.",
          "4. Spongy or low brake pedal: Can indicate air in the lines, worn master cylinder seals, or degraded brake fluid.",
          "5. Pulling to one side: Usually points to a sticking caliper or uneven pad wear.",
        ],
      },
      {
        heading: "Get a Fast Inspection in Yaba",
        body: [
          "A visual brake and rotor check takes less than 20 minutes. Use our Pre-Visit Estimate tool or message us on WhatsApp to book a quick slot.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
