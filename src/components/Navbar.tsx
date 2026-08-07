"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Container } from "./Container";
import logo from "@/assets/logo.webp";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/areas", label: "Areas" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname.startsWith(to);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled ? "bg-background/85 backdrop-blur shadow-soft" : "bg-background/60 backdrop-blur-sm"
      }`}
    >
      <Container className="flex h-24 items-center justify-between md:h-36">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image
            src={logo}
            alt="Junk Services Dubai logo"
            priority
            sizes="(max-width: 768px) 108px, 168px"
            className="h-18 w-auto md:h-28"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive(pathname, n.to) ? "text-primary" : "text-foreground/80"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-lg p-2 text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
        </button>
      </Container>

      {/* Always rendered so `aria-controls="mobile-menu"` always resolves; the
          `hidden` attribute removes it from layout + the a11y tree when closed
          (visually identical to not rendering it). */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="animate-in fade-in slide-in-from-top-2 overflow-hidden border-t border-border bg-background duration-200 md:hidden"
      >
        <Container className="flex flex-col gap-1 py-4">
          {NAV.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-3 text-base font-medium hover:bg-muted ${
                isActive(pathname, n.to)
                  ? "bg-primary-soft text-primary"
                  : "text-foreground/80"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </Container>
      </nav>
    </header>
  );
}
