import type { ServiceId } from "@/data/services";

export interface ServiceDetail {
  metaTitle: string;
  metaDescription: string;
  intro: string;
  warningSigns: string[];
  /** What is checked before an estimate is given */
  inspection: string;
  goodToKnow: string[];
  relatedArticle?: string;
  /** True when the estimator lists a price range for this service */
  hasEstimate?: boolean;
}

export const SERVICE_DETAILS: Record<ServiceId, ServiceDetail> = {
  diagnostics: {
    metaTitle: "Car Diagnostics & Fault Scanning in Yaba, Lagos",
    metaDescription:
      "Check Engine light on? Computer fault scanning for engine, ABS and airbag systems at our Yaba, Lagos workshop, with the results explained before any repair.",
    intro:
      "A warning light tells you something is wrong, not what to replace. We scan the car's computer, check live sensor readings and test the suspected part, so you don't pay for parts you don't need.",
    warningSigns: [
      "Check Engine, ABS or airbag light stays on",
      "Engine hesitates, jerks or loses power",
      "Fuel consumption goes up without a clear reason",
      "The car goes into limp mode or won't rev normally",
    ],
    inspection:
      "We read the stored fault codes, look at live sensor data and inspect the related parts and wiring.",
    goodToKnow: [
      "A fault code points to a system, not always to a failed part. That's why we test before recommending a replacement.",
      "A flashing Check Engine light usually means a serious misfire. Ease off and have the car checked as soon as you can.",
    ],
    hasEstimate: true,
  },
  "routine-servicing": {
    metaTitle: "Car Servicing & Oil Change in Yaba, Lagos",
    metaDescription:
      "Oil and filter changes, fluid checks and safety inspections for cars, SUVs and fleets at our workshop in Yaba, Lagos.",
    intro:
      "Regular servicing is the cheapest way to protect an engine. Heat, dust and long hours in traffic wear oil out faster, so service intervals matter more in Lagos than on open roads.",
    warningSigns: [
      "Oil on the dipstick is dark, gritty or low",
      "The engine ticks or sounds louder than usual",
      "An oil or service light is showing",
      "You can't remember when it was last serviced",
    ],
    inspection:
      "We check the oil, filters, fluid levels and the main safety items, and note anything that needs attention.",
    goodToKnow: [
      "As a guide, service every 5,000 km on mineral or semi-synthetic oil, or every 8,000–10,000 km on full synthetic.",
      "If the red oil pressure light comes on while driving, stop safely and switch off the engine.",
    ],
    relatedArticle: "preventive-maintenance-checklist-lagos-corporate-fleets",
    hasEstimate: true,
  },
  brakes: {
    metaTitle: "Brake Repair & Brake Pad Replacement in Yaba, Lagos",
    metaDescription:
      "Brake pads, discs, shoes and brake fluid service in Yaba, Lagos. Squealing, grinding or a soft pedal? Have your brakes inspected.",
    intro:
      "Stop-and-go traffic is hard on brakes. Replacing pads on time is a simple job, but waiting until metal grinds on metal usually means paying for discs too.",
    warningSigns: [
      "Squealing or grinding when you brake",
      "The pedal feels soft or sinks low",
      "The steering wheel shakes under braking",
      "The car pulls to one side when stopping",
    ],
    inspection:
      "We check pad and shoe thickness, disc condition, calipers, and the brake fluid and lines.",
    goodToKnow: [
      "Have your pads checked about every 10,000 km, or straight away if you hear noise.",
      "If the pedal goes to the floor or the brake warning light stays on, don't drive the car. Call us first.",
    ],
    relatedArticle: "5-signs-your-brake-pads-need-immediate-attention",
    hasEstimate: true,
  },
  suspension: {
    metaTitle: "Suspension & Steering Repair in Yaba, Lagos",
    metaDescription:
      "Shock absorbers, control arms, bushings, tie rods and steering rack repairs for Lagos roads at our workshop in Yaba.",
    intro:
      "Potholes and rough roads wear out bushings, joints and shocks long before the rest of the car. Worn suspension also eats tyres and makes the car harder to control.",
    warningSigns: [
      "Knocking or clunking over bumps",
      "The car bounces or leans more than it used to",
      "Steering feels loose or wanders",
      "Tyres wear unevenly on one edge",
    ],
    inspection:
      "We check shocks, bushings, ball joints, tie rods and the steering rack for play, leaks and wear.",
    goodToKnow: [
      "One worn part can sound like another, so each joint should be checked before anything is replaced.",
      "Wheel alignment should be checked after steering or suspension parts are changed.",
    ],
  },
  "ac-servicing": {
    metaTitle: "Car AC Repair & Regas in Yaba, Lagos",
    metaDescription:
      "Car AC blowing warm air? Leak checks, pressure testing, regas, compressor and condenser repair at our workshop in Yaba, Lagos.",
    intro:
      "If your AC cools on the move but turns warm in traffic, more gas may not be the answer. We look for the cause first, because refrigerant that has dropped has usually leaked out.",
    warningSigns: [
      "Warm air when idling or in traffic",
      "Weak airflow or a musty smell",
      "Rattling when the AC switches on",
      "Cooling fades again soon after a top-up",
    ],
    inspection:
      "We measure system pressure, check for leaks, and inspect the condenser fan, compressor and condenser.",
    goodToKnow: [
      "Repeated top-ups without fixing the leak cost more over time and can damage the compressor.",
      "A weak condenser fan is a common reason for poor cooling in standstill traffic.",
    ],
    relatedArticle: "why-car-ac-stops-cooling-in-lagos-traffic",
    hasEstimate: true,
  },
  electrical: {
    metaTitle: "Auto Electrician in Yaba, Lagos",
    metaDescription:
      "Battery, alternator, starter motor and wiring faults traced and repaired at our auto workshop in Yaba, Lagos.",
    intro:
      "Electrical faults are easy to misdiagnose. A battery that keeps dying may be fine, with the real problem in the alternator or a circuit that stays on. We test the system before replacing anything.",
    warningSigns: [
      "Slow cranking, clicking or no start",
      "The battery light comes on while driving",
      "Headlights dim or flicker",
      "A new battery keeps running flat",
    ],
    inspection:
      "We test the battery, charging output and starter, then trace the wiring, fuses and connections.",
    goodToKnow: [
      "If the battery light comes on while driving, the car may be running on the battery alone and could stop.",
      "Fuses that keep blowing point to a fault. Fitting a bigger fuse can start a fire.",
    ],
  },
  "engine-gearbox": {
    metaTitle: "Engine & Gearbox Repair in Yaba, Lagos",
    metaDescription:
      "Engine overhauls, cylinder head work, timing belt and chain service, and gearbox rebuilds at our workshop in Yaba, Lagos.",
    intro:
      "Engine and gearbox work is a big decision, so it should start with proof of what has failed. We confirm the fault and explain your options before you commit to a major repair.",
    warningSigns: [
      "Overheating or losing coolant",
      "Blue or thick white smoke from the exhaust",
      "Knocking from the engine",
      "Gears slip, jerk or engage late",
    ],
    inspection:
      "We scan for faults, check fluids and run the tests the symptoms call for. Some faults can only be confirmed by opening the unit.",
    goodToKnow: [
      "If the temperature gauge climbs into the red, stop and switch off. Never open a hot radiator cap.",
      "If we find more damage once the unit is open, we send you an updated estimate before continuing.",
    ],
  },
  bodywork: {
    metaTitle: "Panel Beating & Car Painting in Yaba, Lagos",
    metaDescription:
      "Dent repair, accident damage, panel replacement, and spot or full-body car painting at our workshop in Yaba, Lagos.",
    intro:
      "Panel beating is where our story began: our founder started out in the trade in 1992. We repair dents and accident damage, replace panels that can't be saved, and repaint from a single spot to the full body.",
    warningSigns: [
      "Dents, creases or scraped panels",
      "Bubbling paint or visible rust",
      "Doors, bonnet or boot no longer line up",
      "Faded, peeling or mismatched paint",
    ],
    inspection:
      "We look at the damaged panels and what sits behind them, then advise whether to repair or replace.",
    goodToKnow: [
      "Damage behind a bumper or panel often can't be seen in photos, so we confirm the price after seeing the car.",
      "Scratches down to bare metal are best treated early, before rust spreads.",
    ],
  },
};
