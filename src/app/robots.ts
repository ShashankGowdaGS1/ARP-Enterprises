import type { MetadataRoute } from "next";
import { getMetadataBaseUrl, isIndexableDeployment } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexableDeployment()) {
    return {
      rules: [
        {
          // Allow link-preview fetchers to read Open Graph tags & preview artwork
          // while keeping search engines blocked during review.
          userAgent: [
            "WhatsApp",
            "facebookexternalhit",
            "Twitterbot",
            "LinkedInBot",
          ],
          allow: ["/", "/brand/"],
          disallow: [
            "/api/",
            "/offline",
            "/review",
            "/review/",
            "/api/private-review/",
            "/dev-preview",
            "/dev-preview/",
          ],
        },
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  const siteUrl = getMetadataBaseUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/offline",
        "/review",
        "/review/",
        "/api/private-review/",
        "/dev-preview",
        "/dev-preview/",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
