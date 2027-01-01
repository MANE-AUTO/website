"use client";

import { useState } from "react";
import Image from "next/image";
import { AlertTriangle, CheckCircle2, MessageCircle, Wrench } from "lucide-react";
import { CAR_PARTS_EXPLAINERS } from "@/data/parts";
import { getWhatsAppUrl } from "@/config/site";
import { MobileAccordion } from "@/components/ui/MobileAccordion";

export function PartsExplainer() {
  const [activeId, setActiveId] = useState(CAR_PARTS_EXPLAINERS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activePart =
    CAR_PARTS_EXPLAINERS.find((p) => p.id === activeId) ?? CAR_PARTS_EXPLAINERS[0];

  const waUrl = getWhatsAppUrl(
    `Hello MANE, I'm noticing warning signs related to my ${activePart.name}. I'd like to book an inspection.`
  );

  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-brand-red uppercase">
            Know Your Vehicle
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-charcoal sm:text-3xl">
            Common Car Parts & Warning Signs on Lagos Roads
          </h2>
          <p className="mt-2 text-sm text-brand-slate sm:mt-2.5 sm:text-base">
            Catching wear-and-tear early saves you from roadside breakdowns and expensive secondary damage.
          </p>
        </div>

        {/* Mobile Accordion */}
        <div className="mt-6 sm:hidden">
          <MobileAccordion
            hideAbove="sm"
            defaultOpenId={CAR_PARTS_EXPLAINERS[0].id}
            items={CAR_PARTS_EXPLAINERS.map((part) => {
              const partWaUrl = getWhatsAppUrl(
                `Hello MANE, I'm noticing warning signs related to my ${part.name}. I'd like to book an inspection.`
              );

              return {
                id: part.id,
                title: part.name,
                subtitle: part.category,
                content: (
                  <div className="pt-2">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-brand-charcoal">
                      {!failedImages[part.id] ? (
                        <Image
                          src={part.image}
                          alt={part.name}
                          fill
                          sizes="100vw"
                          className="object-cover"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [part.id]: true,
                            }))
                          }
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center p-6 text-center text-gray-400">
                          <Wrench className="h-8 w-8 text-brand-red/70" />
                          <span className="mt-2 text-xs font-medium tracking-wider uppercase">
                            {part.category}
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-brand-slate">
                      {part.whatItDoes}
                    </p>

                    <div className="mt-4">
                      <h4 className="flex items-center gap-2 text-xs font-bold text-brand-charcoal">
                        <AlertTriangle className="h-3.5 w-3.5 text-brand-red" />
                        Warning Signs to Watch For
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {part.warningSigns.map((sign) => (
                          <li
                            key={sign}
                            className="flex items-start gap-2 text-xs leading-relaxed text-brand-slate"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                            <span>{sign}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-brand-border bg-brand-surface p-3 text-xs text-brand-charcoal">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                      <span>
                        <strong>MANE Tip:</strong> {part.recommendedAction}
                      </span>
                    </div>

                    <a
                      href={partWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-red-hover"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>Book {part.name} Inspection</span>
                    </a>
                  </div>
                ),
              };
            })}
          />
        </div>

        {/* Desktop Selector Tabs */}
        <div className="mt-8 hidden flex-wrap gap-2.5 sm:flex">
          {CAR_PARTS_EXPLAINERS.map((part) => {
            const isActive = part.id === activePart.id;
            return (
              <button
                key={part.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(part.id)}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-brand-red text-white shadow-xs"
                    : "border border-brand-border bg-brand-surface text-brand-charcoal hover:border-brand-red/40"
                }`}
              >
                {part.name}
              </button>
            );
          })}
        </div>

        {/* Desktop Active Part Card */}
        <div className="mt-8 hidden overflow-hidden rounded-2xl border border-brand-border bg-brand-surface sm:grid lg:grid-cols-12">
          {/* Image Slot */}
          <div className="relative flex aspect-[16/10] items-center justify-center bg-brand-charcoal sm:aspect-auto sm:min-h-[260px] lg:col-span-5">
            {!failedImages[activePart.id] ? (
              <Image
                key={activePart.id}
                src={activePart.image}
                alt={activePart.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                onError={() =>
                  setFailedImages((prev) => ({
                    ...prev,
                    [activePart.id]: true,
                  }))
                }
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center text-gray-400">
                <Wrench className="h-10 w-10 text-brand-red/70" />
                <span className="mt-2 text-xs font-medium tracking-wider uppercase">
                  {activePart.category}
                </span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-7">
            <div>
              <span className="inline-block rounded-full bg-brand-red/10 px-3 py-1 text-xs font-semibold text-brand-red">
                {activePart.category}
              </span>
              <h3 className="mt-3 text-xl font-bold text-brand-charcoal sm:text-2xl">
                {activePart.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-slate">
                {activePart.whatItDoes}
              </p>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-bold text-brand-charcoal">
                  <AlertTriangle className="h-4 w-4 text-brand-red" />
                  Warning Signs to Watch For
                </h4>
                <ul className="mt-3 space-y-2">
                  {activePart.warningSigns.map((sign) => (
                    <li
                      key={sign}
                      className="flex items-start gap-2 text-sm text-brand-slate"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg border border-brand-border bg-white p-3.5 text-sm text-brand-charcoal">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <span>
                  <strong>MANE Tip:</strong> {activePart.recommendedAction}
                </span>
              </div>
            </div>

            <div className="mt-5 pt-2 sm:mt-6 sm:pt-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-red-hover sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Book {activePart.name} Inspection</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
