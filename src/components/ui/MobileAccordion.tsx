"use client";

import { useState, useEffect, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export interface MobileAccordionItem {
  id: string;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  content: ReactNode;
}

interface MobileAccordionProps {
  items: MobileAccordionItem[];
  /** Item ID expanded by default on mobile. Omit to start all collapsed. */
  defaultOpenId?: string;
  /** When true, automatically expands the item matching window.location.hash */
  syncHash?: boolean;
  /** Visual style for light pages vs. dark charcoal sections/footer */
  variant?: "light" | "dark";
  /** Breakpoint at which the accordion hides (defaults to md:hidden) */
  hideAbove?: "sm" | "md";
}

export function MobileAccordion({
  items,
  defaultOpenId,
  syncHash = false,
  variant = "light",
  hideAbove = "md",
}: MobileAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  useEffect(() => {
    if (!syncHash) return;

    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && items.some((item) => item.id === hash)) {
        setOpenId(hash);
        const el = document.getElementById(`${hash}-mobile`);
        if (el && window.getComputedStyle(el).display !== "none") {
          // "auto" follows the CSS scroll-behavior, which respects reduced motion
          el.scrollIntoView({ behavior: "auto", block: "center" });
        }
      }
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [syncHash, items]);

  const hideClass = hideAbove === "sm" ? "sm:hidden" : "md:hidden";
  const isDark = variant === "dark";

  return (
    <div
      className={`${hideClass} divide-y overflow-hidden rounded-xl border ${
        isDark
          ? "divide-gray-800 border-gray-800 bg-white/[0.02]"
          : "divide-brand-border border-brand-border bg-white"
      }`}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        // IDs can't contain spaces: aria-controls treats them as separators
        const safeId = item.id.replace(/\s+/g, "-");
        const panelId = `accordion-panel-${safeId}`;
        const triggerId = `accordion-trigger-${safeId}`;

        return (
          <div key={item.id} id={syncHash ? `${item.id}-mobile` : undefined}>
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={isOpen ? panelId : undefined}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition ${
                isDark
                  ? "hover:bg-white/5"
                  : isOpen
                  ? "bg-brand-surface/70"
                  : "hover:bg-brand-surface/40"
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                {item.icon && <div className="shrink-0">{item.icon}</div>}
                <div className="min-w-0">
                  <span
                    className={`block text-sm font-bold ${
                      isDark ? "text-white" : "text-brand-charcoal"
                    }`}
                  >
                    {item.title}
                  </span>
                  {item.subtitle && (
                    <span
                      className={`mt-0.5 block truncate text-xs ${
                        isDark ? "text-gray-400" : "text-brand-slate"
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  )}
                </div>
              </div>

              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  isOpen
                    ? isDark
                      ? "rotate-180 text-brand-red-light"
                      : "rotate-180 text-brand-red"
                    : isDark
                    ? "text-gray-400"
                    : "text-brand-slate"
                }`}
              />
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className={`px-4 pb-4 pt-1 ${
                  isDark ? "text-gray-300" : "text-brand-slate"
                }`}
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
