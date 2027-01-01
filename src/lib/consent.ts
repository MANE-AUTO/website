export type Consent = "granted" | "denied";

const KEY = "mane-analytics-consent";
const listeners = new Set<() => void>();

// Keeps the choice for this visit if the browser blocks localStorage
let fallback: Consent | null = null;
let reopened = false;

const notify = () => listeners.forEach((listener) => listener());

function read(): Consent | null {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : fallback;
  } catch {
    return fallback;
  }
}

export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export const getConsent = read;
export const getBannerOpen = () => reopened || read() === null;

export function openConsentBanner() {
  reopened = true;
  notify();
}

export function saveConsent(next: Consent) {
  const previous = read();
  fallback = next;
  reopened = false;
  try {
    window.localStorage.setItem(KEY, next);
  } catch {
    // Storage blocked: the in-memory fallback still applies
  }

  if (previous === "granted" && next === "denied") {
    clearAnalyticsCookies();
    // Analytics scripts can't be unloaded, so start from a clean page
    window.location.reload();
    return;
  }
  notify();
}

function clearAnalyticsCookies() {
  const parts = window.location.hostname.split(".");
  const domains = parts.map((_, i) => parts.slice(i).join("."));
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}
