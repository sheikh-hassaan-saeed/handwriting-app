import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

/** Remove the " | HandwritingMaker" suffix for use inside share images. */
function shortTitle(title: string): string {
  return title.replace(/\s*[|–—-]+\s*HandwritingMaker\s*$/i, "").replace(/\s{2,}/g, " ").trim();
}

/** Absolute URL of the branded share image for a title. */
export function ogImageUrl(title: string, format: "og" | "pin" = "og"): string {
  const params = new URLSearchParams({ title: shortTitle(title) });
  if (format === "pin") params.set("format", "pin");
  return `${SITE_URL}/og?${params.toString()}`;
}

/**
 * Open Graph and Twitter metadata for a page, with its own title,
 * description, URL and branded share image. Without this, pages inherit the
 * homepage's og:title from the root layout.
 */
export function socialMeta(
  title: string,
  description: string,
  path: string,
  type: "website" | "article" = "website"
): Pick<Metadata, "openGraph" | "twitter"> {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const image = { url: ogImageUrl(title), width: 1200, height: 630, alt: shortTitle(title) };
  return {
    openGraph: { title, description, url, siteName: "HandwritingMaker", type, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
