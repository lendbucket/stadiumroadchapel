import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/donate/thank-you"],
      },
    ],
    sitemap: "https://www.stadiumroadchapel.com/sitemap.xml",
  };
}
