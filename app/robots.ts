import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // The raw color cut-out only looks right with the hero's CSS, so keep it out of image results.
      { userAgent: "Googlebot-Image", allow: "/", disallow: "/profile-cutout-v2.webp" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
