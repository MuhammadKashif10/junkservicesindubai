import { NextResponse, type NextRequest } from "next/server";
import { cdnKey, cdnUrlForKey } from "@/lib/imageCdn";

/**
 * SEO-safe permanent redirect for blog images migrated to Cloudflare R2.
 *
 * Old, already-indexed URLs (https://www.junkserviceindubai.com/blog/x.webp)
 * 301 to the Cloudflare URL so Google Images, backlinks and cached social
 * cards transfer to the new location. Gated by the same manifest + env kill
 * switch as the page markup (see @/lib/imageCdn): a file that isn't verified
 * in R2 is NOT redirected and keeps being served from /public on Vercel.
 *
 * The matcher only covers image files under /blog/, so article pages
 * (/blog/<slug>) never run this middleware.
 */
export function middleware(request: NextRequest) {
  let path: string;
  try {
    path = decodeURIComponent(request.nextUrl.pathname);
  } catch {
    return NextResponse.next();
  }
  const key = cdnKey(path);
  if (!key) return NextResponse.next();
  return NextResponse.redirect(cdnUrlForKey(key), 301);
}

export const config = {
  runtime: "nodejs",
  matcher: ["/blog/:file([^/]+\\.(?:webp|png|jpe?g|avif|gif|svg))"],
};
