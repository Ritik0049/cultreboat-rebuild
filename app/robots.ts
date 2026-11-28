import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// This is a demo rebuild, so keep it out of Google so it doesn't compete
// with the real cultreboat.com. On the real site this would be allow: "/".
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}