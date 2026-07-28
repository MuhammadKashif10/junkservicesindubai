import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { waLink, telLink } from "@/lib/site";

export function StickyCTA() {
  return (
    <>
      {/* Floating WhatsApp - always visible */}
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-20 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[oklch(0.68_0.17_150)] text-white shadow-pop transition hover:scale-105 md:bottom-6 md:right-6 md:h-16 md:w-16"
      >
        <FaWhatsapp className="h-7 w-7 md:h-8 md:w-8" />
      </a>

      {/* Mobile-only call bar */}
      <a
        href={telLink}
        aria-label="Call now"
        className="fixed bottom-4 left-4 right-20 z-50 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-pop md:hidden"
      >
        <FaPhoneAlt className="h-4 w-4" /> Call Now
      </a>
    </>
  );
}
