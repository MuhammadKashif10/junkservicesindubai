"use client";

import { useState } from "react";
import { FaXTwitter, FaFacebookF, FaLinkedinIn, FaWhatsapp, FaLink, FaCheck } from "react-icons/fa6";

/**
 * Social share row for an article. Share targets are built from the article's
 * absolute canonical `url` (passed from the server) so links are correct even
 * before hydration. "Copy link" uses the Clipboard API with a brief confirmation.
 */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const targets = [
    { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, Icon: FaXTwitter },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FaFacebookF },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: FaLinkedinIn },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: FaWhatsapp },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — silently ignore.
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-foreground">Share:</span>
      {targets.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition hover:border-primary hover:text-primary"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy article link"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition hover:border-primary hover:text-primary"
      >
        {copied ? <FaCheck className="h-4 w-4 text-accent" /> : <FaLink className="h-4 w-4" />}
      </button>
    </div>
  );
}
