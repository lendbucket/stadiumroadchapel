import type { MetadataRoute } from "next";
import { NEWS_POSTS } from "@/data/news";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/our-story",
    "/the-building",
    "/visit",
    "/ceremonies",
    "/community",
    "/donate",
    "/news",
    "/contact",
    "/prayer",
    "/volunteer",
    "/faq",
    "/privacy",
    "/terms",
    "/donation-terms",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/news" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/donate" ? 0.9 : 0.7,
  }));

  const newsRoutes = NEWS_POSTS.map((post) => ({
    url: `${SITE_URL}/news/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...newsRoutes];
}
