import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  const url = getWhatsAppUrl(
    "Hello Musibau Azeez Nigeria Enterprises, I need assistance with my vehicle."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-brand-charcoal shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
