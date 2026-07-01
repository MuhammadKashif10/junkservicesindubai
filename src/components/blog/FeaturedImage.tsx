import Image from "next/image";
import type { StaticImageData } from "next/image";

/**
 * Article featured image. Rendered with `priority` because it is the LCP
 * element on an article page. Supports both /public string paths and imported
 * static assets via next/image's `fill`.
 */
export function FeaturedImage({
  src,
  alt,
  caption,
}: {
  src: string | StaticImageData;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="mx-auto max-w-4xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-muted shadow-pop">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  );
}
