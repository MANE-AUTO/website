"use client";

import { useState, useRef } from "react";
import {
  Calculator,
  Wrench,
  Check,
  MessageCircle,
  Clock,
  Info,
  Mail,
  AlertCircle,
} from "lucide-react";
import {
  ROUTINE_ESTIMATES,
  type VehicleClass,
} from "@/data/services";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { trackLead } from "@/lib/analytics";

const VEHICLE_CLASSES: {
  id: VehicleClass;
  label: string;
  examples: string;
}[] = [
  { id: "sedan", label: "Sedan / Hatchback", examples: "Corolla, Camry, Accord, Civic" },
  { id: "suv", label: "SUV / Pickup", examples: "RAV4, Highlander, Lexus RX, Sienna, Hilux" },
  { id: "luxury", label: "Luxury / European", examples: "Mercedes, BMW, Range Rover, other Lexus" },
];

const FAULT_CATEGORIES = [
  "Check Engine / Warning Light",
  "AC Not Cooling Properly",
  "Brakes / Suspension Noise",
  "Engine Overheating or Misfire",
  "Gearbox / Transmission Issue",
  "Electrical / Battery / Starter",
  "Body Damage / Paintwork",
  "Other / Not Sure",
];

function formatNGN(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function QuoteTool() {
  const [activeTab, setActiveTab] = useState<"routine" | "triage">("routine");

  // Tier 1 State
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>("sedan");
  const [selectedIds, setSelectedIds] = useState<string[]>(["oil-service"]);
  const [routineVehicleInfo, setRoutineVehicleInfo] = useState("");

  // Tier 2 State
  const [triageVehicle, setTriageVehicle] = useState("");
  const [triageError, setTriageError] = useState<string | null>(null);
  const triageVehicleRef = useRef<HTMLInputElement>(null);
  const [faultCategory, setFaultCategory] = useState(FAULT_CATEGORIES[0]);
  const [symptoms, setSymptoms] = useState("");
  const [drivable, setDrivable] = useState<"yes" | "tow" | "unsure">("yes");
  const [isFleet, setIsFleet] = useState(false);

  const validateTriage = (): boolean => {
    const trimmed = triageVehicle.trim();
    if (trimmed.length < 3) {
      setTriageError(
        "Please enter your vehicle make, model, and year (e.g., 2015 Toyota Sienna)."
      );
      triageVehicleRef.current?.focus();
      return false;
    }
    setTriageError(null);
    return true;
  };

  const handleTriageWhatsApp = () => {
    if (!validateTriage()) return;
    trackLead("whatsapp");
    window.open(getWhatsAppUrl(triageMessage), "_blank", "noopener,noreferrer");
  };

  const handleTriageEmail = () => {
    if (!validateTriage()) return;
    trackLead("email");
    window.location.href = triageEmailHref;
  };

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Tier 1 Totals
  const selectedServices = ROUTINE_ESTIMATES.filter((s) =>
    selectedIds.includes(s.id)
  );
  const totalMin = selectedServices.reduce(
    (sum, s) => sum + s.priceRangeNGN[vehicleClass].min,
    0
  );
  const totalMax = selectedServices.reduce(
    (sum, s) => sum + s.priceRangeNGN[vehicleClass].max,
    0
  );

  const selectedClassLabel =
    VEHICLE_CLASSES.find((v) => v.id === vehicleClass)?.label ?? vehicleClass;

  const routineWaMessage = [
    "Hello MANE, I'd like to book a routine service based on your website estimator:",
    `• Vehicle Class: ${selectedClassLabel}`,
    routineVehicleInfo.trim() ? `• Vehicle: ${routineVehicleInfo.trim()}` : null,
    `• Selected Services: ${
      selectedServices.length > 0
        ? selectedServices.map((s) => s.name).join(", ")
        : "General Inspection"
    }`,
    selectedServices.length > 0
      ? `• Ballpark Estimate Shown: ${formatNGN(totalMin)} – ${formatNGN(totalMax)}`
      : null,
    "Please let me know your earliest available slot.",
  ]
    .filter(Boolean)
    .join("\n");

  const drivableLabel =
    drivable === "yes"
      ? "Yes, drivable"
      : drivable === "tow"
      ? "No, may need towing"
      : "Not sure";

  const triageMessage = [
    `Hello MANE, I need a ${isFleet ? "corporate fleet" : "vehicle"} fault triage:`,
    `• Vehicle: ${triageVehicle.trim() || "Not specified"}`,
    `• Issue Category: ${faultCategory}`,
    `• Drivable: ${drivableLabel}`,
    `• Symptoms: ${symptoms.trim() || "Will explain on chat"}`,
  ].join("\n");

  const triageEmailHref = `mailto:${siteConfig.contact.fleetEmail}?subject=${encodeURIComponent(
    `${isFleet ? "Fleet " : ""}Fault Triage: ${triageVehicle.trim() || faultCategory}`
  )}&body=${encodeURIComponent(triageMessage)}`;

  return (
    <div className="mx-auto max-w-5xl">
      {/* Mode Switcher */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          aria-pressed={activeTab === "routine"}
          onClick={() => setActiveTab("routine")}
          className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition ${
            activeTab === "routine"
            ? "border-brand-red bg-[#FDF2F2] shadow-md ring-1 ring-brand-red"
            : "border-brand-border bg-white shadow-sm hover:border-brand-charcoal/30"
          }`}
        >
          <div
            className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
              activeTab === "routine"
              ? "bg-brand-red text-white"
              : "bg-brand-surface text-brand-charcoal"
            }`}
          >
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-sm font-bold text-brand-charcoal">
              Get a Price for Routine Work
            </span>
            <span className="mt-0.5 block text-xs text-brand-slate">
              Instant ballpark NGN ranges for oil changes, scans, AC regas & brake pads.
            </span>
          </div>
        </button>

        <button
          type="button"
          aria-pressed={activeTab === "triage"}
          onClick={() => setActiveTab("triage")}
          className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition ${
            activeTab === "triage"
            ? "border-brand-red bg-[#FDF2F2] shadow-md ring-1 ring-brand-red"
            : "border-brand-border bg-white shadow-sm hover:border-brand-charcoal/30"
          }`}
        >
          <div
            className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
              activeTab === "triage"
                ? "bg-brand-red text-white"
                : "bg-brand-surface text-brand-charcoal"
            }`}
          >
            <Wrench className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-sm font-bold text-brand-charcoal">
              Describe a Problem
            </span>
            <span className="mt-0.5 block text-xs text-brand-slate">
              Describe warning lights, noises, or mechanical issues for technician review.
            </span>
          </div>
        </button>
      </div>

      {/* TIER 1: ROUTINE ESTIMATOR */}
      {activeTab === "routine" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Selectors */}
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Vehicle Class */}
            <div>
              <h2 className="text-base font-bold text-brand-charcoal">
                1. Select Vehicle Class
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {VEHICLE_CLASSES.map((vc) => {
                  const active = vehicleClass === vc.id;
                  return (
                    <button
                      key={vc.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setVehicleClass(vc.id)}
                      className={`rounded-xl border p-3.5 text-left transition ${
                        active
                          ? "border-brand-red bg-brand-red/5 ring-1 ring-brand-red"
                          : "border-brand-border bg-white hover:bg-brand-surface"
                      }`}
                    >
                      <span className="block text-sm font-bold text-brand-charcoal">
                        {vc.label}
                      </span>
                      <span className="mt-1 block text-[11px] leading-snug text-brand-slate">
                        {vc.examples}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Routine Services */}
            <div>
              <h2 className="text-base font-bold text-brand-charcoal">
                2. Choose Routine Services
              </h2>
              <div className="mt-3 space-y-3">
                {ROUTINE_ESTIMATES.map((service) => {
                  const checked = selectedIds.includes(service.id);
                  const range = service.priceRangeNGN[vehicleClass];

                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleService(service.id)}
                      className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition ${
                        checked
                          ? "border-brand-red bg-brand-red/5"
                          : "border-brand-border bg-white hover:bg-brand-surface"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? "border-brand-red bg-brand-red text-white"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <div>
                          <span className="block text-sm font-bold text-brand-charcoal">
                            {service.name}
                          </span>
                          <span className="mt-0.5 block text-xs text-brand-slate">
                            {service.description}
                          </span>
                          <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-brand-slate">
                            <Clock className="h-3 w-3 text-brand-red" />
                            Est. {service.estimatedDuration}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 text-right text-xs font-bold text-brand-charcoal sm:text-sm">
                        {formatNGN(range.min)} – {formatNGN(range.max)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Vehicle Details */}
            <div>
              <label
                htmlFor="routine-vehicle"
                className="block text-sm font-bold text-brand-charcoal"
              >
                3. Your Car Make, Model & Year (Optional)
              </label>
              <input
                id="routine-vehicle"
                type="text"
                value={routineVehicleInfo}
                onChange={(e) => setRoutineVehicleInfo(e.target.value)}
                placeholder="e.g., 2018 Toyota Camry or 2016 Lexus RX350"
                className="mt-2 w-full rounded-lg border border-brand-border bg-white px-4 py-2.5 text-base text-brand-charcoal sm:text-sm placeholder:text-gray-400 focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
              />
            </div>

            {/* Running total on small screens; right margin clears the WhatsApp button */}
            {selectedServices.length > 0 && (
              <a
                href="#estimate-summary"
                className="sticky bottom-5 z-30 mr-16 flex items-center justify-between gap-3 rounded-xl bg-brand-charcoal px-4 py-2.5 text-white shadow-lg sm:mr-40 lg:hidden"
              >
                <span>
                  <span className="block text-[11px] text-gray-300">Estimated total</span>
                  <span className="block text-sm font-bold">
                    {formatNGN(totalMin)} – {formatNGN(totalMax)}
                  </span>
                </span>
                <span className="text-xs font-semibold underline">Review</span>
              </a>
            )}
          </div>

          {/* Right: Live Estimate Summary */}
          <div id="estimate-summary" className="scroll-mt-24 lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-brand-border bg-brand-charcoal p-6 text-white shadow-sm">
              <span className="text-xs font-semibold tracking-wider text-brand-red-light uppercase">
                Pre-Visit Ballpark Estimate
              </span>
              <p className="mt-1 text-xs text-gray-400">
                Vehicle Class: <strong className="text-white">{selectedClassLabel}</strong>
              </p>

              <div className="mt-5 border-y border-white/10 py-5">
                {selectedServices.length > 0 ? (
                  <>
                    <p className="text-xs text-gray-400">Estimated Total Range</p>
                    <p className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {formatNGN(totalMin)} – {formatNGN(totalMax)}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-gray-300">
                      {selectedServices.map((s) => (
                        <li key={s.id} className="flex justify-between gap-2">
                          <span>• {s.name}</span>
                          <span className="text-gray-400">
                            {formatNGN(s.priceRangeNGN[vehicleClass].min)}+
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="text-sm text-gray-300">
                    Select one or more services on the left to see an instant ballpark range.
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-lg bg-white/5 p-3 text-xs leading-relaxed text-gray-300">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-light" />
                <span>
                  Ranges are estimates based on standard parts grades. Final pricing is confirmed upfront after physical inspection.
                </span>
              </div>

              <a
                href={getWhatsAppUrl(routineWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red-hover"
              >
                <MessageCircle className="h-4 w-4" />
                Send Estimate to WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* TIER 2: COMPLEX FAULT TRIAGE */}
      {activeTab === "triage" && (
        <div className="mt-8 rounded-2xl border border-brand-border bg-white p-6 sm:p-8">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold text-brand-charcoal">
              Describe Your Vehicle Issue
            </h2>
            <p className="mt-1.5 text-sm text-brand-slate">
              Complex mechanical or electrical faults require proper diagnostics before quoting. Fill this out so our service advisor can review it immediately.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="triage-vehicle"
                className="block text-sm font-semibold text-brand-charcoal"
              >
                Vehicle Make, Model & Year *
              </label>
              <input
                ref={triageVehicleRef}
                id="triage-vehicle"
                type="text"
                required
                aria-invalid={Boolean(triageError)}
                aria-describedby={triageError ? "triage-vehicle-error" : undefined}
                value={triageVehicle}
                onChange={(e) => {
                  setTriageVehicle(e.target.value);
                  if (triageError && e.target.value.trim().length >= 3) {
                    setTriageError(null);
                  }
                }}
                placeholder="e.g., 2015 Toyota Sienna"
                className={`mt-2 w-full rounded-lg border px-4 py-2.5 text-base text-brand-charcoal sm:text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 ${
                  triageError
                    ? "border-brand-red bg-brand-red/5 focus:border-brand-red focus:ring-brand-red"
                    : "border-brand-border focus:border-brand-red focus:ring-brand-red"
                }`}
              />
              {triageError && (
                <p
                  id="triage-vehicle-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-red"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{triageError}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="triage-category"
                className="block text-sm font-semibold text-brand-charcoal"
              >
                Primary Issue Category
              </label>
              <select
                id="triage-category"
                value={faultCategory}
                onChange={(e) => setFaultCategory(e.target.value)}
                className="mt-2 w-full rounded-lg border border-brand-border bg-white px-4 py-2.5 text-base text-brand-charcoal sm:text-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
              >
                {FAULT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="triage-symptoms"
                className="block text-sm font-semibold text-brand-charcoal"
              >
                What are you noticing? (Noises, warning lights, when it happens)
              </label>
              <textarea
                id="triage-symptoms"
                rows={4}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="e.g., Check engine light came on yesterday and the car hesitates when accelerating in traffic..."
                className="mt-2 w-full rounded-lg border border-brand-border px-4 py-2.5 text-base text-brand-charcoal sm:text-sm placeholder:text-gray-400 focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
              />
            </div>

            <div>
              <span id="drivable-label" className="block text-sm font-semibold text-brand-charcoal">
                Is the vehicle safely drivable?
              </span>
              <div role="group" aria-labelledby="drivable-label" className="mt-2.5 flex flex-wrap gap-2.5">
                {[
                  { id: "yes", label: "Yes, drivable" },
                  { id: "tow", label: "No, needs towing" },
                  { id: "unsure", label: "Not sure" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={drivable === opt.id}
                    onClick={() => setDrivable(opt.id as "yes" | "tow" | "unsure")}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                      drivable === opt.id
                        ? "border-brand-red bg-brand-red text-white"
                        : "border-brand-border bg-brand-surface text-brand-charcoal hover:border-brand-red/40"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-end">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-brand-charcoal">
                <input
                  type="checkbox"
                  checked={isFleet}
                  onChange={(e) => setIsFleet(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 accent-brand-red"
                />
                <span>This is a corporate / company fleet vehicle</span>
              </label>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-brand-border pt-6 sm:flex-row sm:flex-wrap sm:gap-3.5">
            <button
              type="button"
              onClick={handleTriageWhatsApp}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-hover sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Send Triage via WhatsApp
            </button>

            <button
              type="button"
              onClick={handleTriageEmail}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-brand-border bg-white px-6 py-3 text-sm font-semibold text-brand-charcoal transition hover:bg-brand-surface sm:w-auto"
            >
              <Mail className="h-4 w-4 text-brand-red" />
              {isFleet ? "Email the Fleet Desk" : "Email the Workshop"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
