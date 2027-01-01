export type ServiceId =
  | "diagnostics"
  | "routine-servicing"
  | "brakes"
  | "suspension"
  | "ac-servicing"
  | "electrical"
  | "engine-gearbox"
  | "bodywork";

export interface ServiceItem {
  id: ServiceId;
  /** Page address: /services/<slug> */
  slug: string;
  title: string;
  shortDescription: string;
  highlights: string[];
  iconName:
    | "Cpu"
    | "Droplets"
    | "Disc"
    | "Wrench"
    | "Wind"
    | "Zap"
    | "Cog"
    | "Paintbrush";
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "diagnostics",
    slug: "car-diagnostics",
    title: "Computer Fault Scanning & Diagnostics",
    shortDescription:
      "Accurate OBD-II and manufacturer-grade fault finding to pinpoint issues before spending on parts.",
    highlights: ["Check Engine Light analysis", "ABS & Airbag module scans", "Live sensor telemetry"],
    iconName: "Cpu",
  },
  {
    id: "routine-servicing",
    slug: "routine-servicing",
    title: "Routine Servicing (Oil & Filters)",
    shortDescription:
      "Manufacturer-spec oil changes, filter replacements, and multi-point safety inspections.",
    highlights: ["Synthetic & semi-synthetic oils", "Oil, air & cabin filters", "Fluid top-ups & checks"],
    iconName: "Droplets",
  },
  {
    id: "brakes",
    slug: "brake-repair",
    title: "Brake System Repairs",
    shortDescription:
      "Complete braking safety work from pad replacements to rotor resurfacing and hydraulic bleeding.",
    highlights: ["Brake pad & shoe replacement", "Disc/rotor machining", "Brake fluid flush"],
    iconName: "Disc",
  },
  {
    id: "suspension",
    slug: "suspension-steering",
    title: "Suspension & Steering",
    shortDescription:
      "Built for Lagos roads—restoring ride comfort, stability, and precise steering control.",
    highlights: ["Shock absorbers & struts", "Control arms & bushings", "Steering rack & tie rods"],
    iconName: "Wrench",
  },
  {
    id: "ac-servicing",
    slug: "ac-servicing",
    title: "Auto Air Conditioning Servicing",
    shortDescription:
      "Leak detection, compressor repairs, and genuine refrigerant regassing to keep your cabin ice-cold.",
    highlights: ["AC regas & pressure testing", "Compressor & condenser repair", "Evaporator cleaning"],
    iconName: "Wind",
  },
  {
    id: "electrical",
    slug: "auto-electrical",
    title: "Auto Electrical Troubleshooting",
    shortDescription:
      "Systematic wiring, battery, alternator, and starter motor diagnostics without guesswork.",
    highlights: ["Alternator & starter repairs", "Battery & charging tests", "Wiring harness fixes"],
    iconName: "Zap",
  },
  {
    id: "engine-gearbox",
    slug: "engine-gearbox",
    title: "Engine & Gearbox Overhauls",
    shortDescription:
      "Heavy mechanical repairs and full rebuilds using quality replacement parts and strict tolerances.",
    highlights: ["Timing belt/chain service", "Transmission rebuilds", "Cylinder head & engine overhaul"],
    iconName: "Cog",
  },
  {
    id: "bodywork",
    slug: "panel-beating-painting",
    title: "Panel Beating & Painting",
    shortDescription:
      "Dent repair, panel work and repainting to restore your vehicle after an accident or everyday wear.",
    highlights: ["Dent & accident damage repair", "Panel repair & replacement", "Spot & full-body painting"],
    iconName: "Paintbrush",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return CORE_SERVICES.find((service) => service.slug === slug);
}

export type VehicleClass = "sedan" | "suv" | "luxury";

export interface RoutineServiceEstimate {
  id: string;
  name: string;
  description: string;
  estimatedDuration: string;
  /** Starting ballpark ranges in NGN — TODO: Update with actual workshop rates */
  priceRangeNGN: Record<VehicleClass, { min: number; max: number }>;
}

export const ROUTINE_ESTIMATES: RoutineServiceEstimate[] = [
  {
    id: "computer-scan",
    name: "Full Computer Fault Scan",
    description: "Complete OBD-II system scan with fault code readout and technician explanation.",
    estimatedDuration: "30 – 45 mins",
    priceRangeNGN: {
      sedan: { min: 15000, max: 25000 },
      suv: { min: 20000, max: 30000 },
      luxury: { min: 25000, max: 40000 },
    },
  },
  {
    id: "oil-service",
    name: "Oil & Filter Change",
    description: "Engine oil drain, quality oil filter replacement, and basic fluid check.",
    estimatedDuration: "45 – 60 mins",
    priceRangeNGN: {
      sedan: { min: 45000, max: 75000 },
      suv: { min: 65000, max: 110000 },
      luxury: { min: 95000, max: 160000 },
    },
  },
  {
    id: "ac-regas",
    name: "Auto AC Regas & Pressure Check",
    description: "Leak inspection, system vacuuming, and refrigerant recharge.",
    estimatedDuration: "1 – 1.5 hrs",
    priceRangeNGN: {
      sedan: { min: 25000, max: 45000 },
      suv: { min: 35000, max: 60000 },
      luxury: { min: 45000, max: 80000 },
    },
  },
  {
    id: "brake-pads",
    name: "Front or Rear Brake Pad Service",
    description: "Pad replacement, caliper inspection, and brake fluid level check (labor + standard pads).",
    estimatedDuration: "1 – 2 hrs",
    priceRangeNGN: {
      sedan: { min: 40000, max: 70000 },
      suv: { min: 55000, max: 95000 },
      luxury: { min: 80000, max: 150000 },
    },
  },
];
