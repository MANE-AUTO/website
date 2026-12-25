export interface PartExplainer {
  id: string;
  name: string;
  category: string;
  image: string;
  whatItDoes: string;
  warningSigns: string[];
  recommendedAction: string;
}

export const CAR_PARTS_EXPLAINERS: PartExplainer[] = [
  {
    id: "brake-pads",
    name: "Brake Pads & Rotors",
    category: "Braking Safety",
    image: "/images/parts/brake-pads.jpg",
    whatItDoes:
      "Creates the friction needed to stop your vehicle safely—especially critical in stop-and-go Lagos traffic.",
    warningSigns: [
      "High-pitched squealing or grinding when braking",
      "Steering wheel vibrates when slowing down",
      "Car takes longer to come to a complete stop",
    ],
    recommendedAction: "Inspect every 10,000 km or immediately if you hear noise.",
  },
  {
    id: "ac-compressor",
    name: "Auto AC Compressor & Condenser",
    category: "Cabin Cooling",
    image: "/images/parts/ac-compressor.jpg",
    whatItDoes:
      "Pressurizes and circulates refrigerant so your AC blows ice-cold even in midday gridlock.",
    warningSigns: [
      "AC blows warm air while idling in traffic",
      "Rattling noise when the AC clutch engages",
      "Musty smell or weak airflow from vents",
    ],
    recommendedAction: "Pressure-test for leaks before topping up refrigerant.",
  },
  {
    id: "oil-filters",
    name: "Engine Oil & Filters",
    category: "Engine Longevity",
    image: "/images/parts/oil-filter.jpg",
    whatItDoes:
      "Lubricates moving engine parts, traps dust/debris, and prevents overheating and sludge buildup.",
    warningSigns: [
      "Dark, gritty oil on the dipstick",
      "Dashboard oil warning or Check Engine light",
      "Louder engine ticking or sluggish acceleration",
    ],
    recommendedAction: "Service every 5,000 km (mineral/semi) or 8,000–10,000 km (full synthetic).",
  },
  {
    id: "shock-absorbers",
    name: "Shock Absorbers & Bushings",
    category: "Suspension & Ride",
    image: "/images/parts/suspension.jpg",
    whatItDoes:
      "Absorbs impact from potholes and uneven roads while keeping your tyres firmly planted.",
    warningSigns: [
      "Clunking or knocking sounds over bumps",
      "Car bounces excessively or leans on turns",
      "Uneven tyre wear on the inner or outer edges",
    ],
    recommendedAction: "Inspect suspension joints before long highway trips.",
  },
];
