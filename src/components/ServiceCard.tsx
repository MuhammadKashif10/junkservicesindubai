import Image from "next/image";
import { HiArrowRight } from "react-icons/hi";
import Link from "next/link";
import { serviceUrl, type Service } from "@/lib/site";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <article
      style={{ animationDelay: `${(index % 6) * 50}ms` }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition animate-in fade-in slide-in-from-bottom-4 duration-500 hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
        <Link
          href={serviceUrl(service.slug)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:gap-2.5"
        >
          Learn More <HiArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
