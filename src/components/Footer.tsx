import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Container } from "./Container";
import { FooterMap } from "./FooterMap";
import { SITE, SERVICES, AREAS, serviceUrl, areaUrl, waLink, telLink } from "@/lib/site";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Image src={logo} alt={SITE.name} sizes="120px" className="h-20 w-auto" />
          <p className="mt-4 text-sm text-muted-foreground">{SITE.tagline}</p>
          <div className="mt-5 space-y-2 text-sm">
            <a href={telLink} className="flex items-center gap-2 text-foreground hover:text-primary">
              <FaPhoneAlt className="h-4 w-4 text-primary" /> {SITE.phoneDisplay}
            </a>
            <a href={waLink()} target="_blank" rel="noopener" className="flex items-center gap-2 text-foreground hover:text-accent">
              <FaWhatsapp className="h-4 w-4 text-accent" /> WhatsApp Us
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 text-foreground hover:text-primary">
              <FaEnvelope className="h-4 w-4 text-primary" /> {SITE.email}
            </a>
            <p className="flex items-center gap-2 text-muted-foreground">
              <FaMapMarkerAlt className="h-4 w-4 text-primary" /> {SITE.address}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Company</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link href="/services" className="hover:text-primary">Services</Link></li>
            <li><Link href="/areas" className="hover:text-primary">Areas We Serve</Link></li>
            <li><Link href="/blog" className="hover:text-primary">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Top Services</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {SERVICES.slice(0, 7).map((s) => (
              <li key={s.slug}>
                <Link href={serviceUrl(s.slug)} className="hover:text-primary">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Areas</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-muted-foreground">
            {AREAS.slice(0, 12).map((a) => (
              <li key={a.slug}><Link href={areaUrl(a.slug)} className="hover:text-primary">{a.name}</Link></li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="py-8">
          <FooterMap />
        </Container>
      </div>
      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.domain}</p>
        </Container>
      </div>
    </footer>
  );
}
