"use client";

import { useEffect } from "react";
import { trackLead } from "@/lib/analytics";

/** Tracks clicks on every WhatsApp, phone and email link from one listener. */
export function LeadTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const href = event.target.closest("a")?.getAttribute("href");
      if (!href) return;

      if (href.startsWith("https://wa.me/")) trackLead("whatsapp");
      else if (href.startsWith("tel:")) trackLead("call");
      else if (href.startsWith("mailto:")) trackLead("email");
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
