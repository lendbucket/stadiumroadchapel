import type { MetadataRoute } from "next";
import { NEWS_POSTS } from "@/data/news";

const BASE_URL = "https://www.stadiumroadchapel.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/visit",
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
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/news" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/donate" ? 0.9 : 0.7,
  }));

  const newsRoutes = NEWS_POSTS.map((post) => ({
    url: `${BASE_URL}/news/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...newsRoutes];
}
