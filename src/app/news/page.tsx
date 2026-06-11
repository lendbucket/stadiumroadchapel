import type { Metadata } from "next";
import Link from "next/link";
import { NEWS_POSTS } from "@/data/news";
import { SITE_URL } from "@/lib/constants";
import BreadcrumbSchema from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Chapel Build News | Stadium Road Chapel",
  description:
    "Follow the latest updates on the Stadium Road Chapel build in Alice, Texas. Honest construction news, project milestones, and community updates from Stadium Road.",
  alternates: { canonical: `${SITE_URL}/news` },
  openGraph: {
    title: "Chapel Build News | Stadium Road Chapel",
    description: "Follow the latest updates on the Stadium Road Chapel build in Alice, Texas. Honest construction news, project milestones, and community updates from Stadium Road.",
    url: `${SITE_URL}/news`,
  },
  twitter: {
    card: "summary",
    title: "Chapel Build News | Stadium Road Chapel",
    description: "Follow the latest updates on the Stadium Road Chapel build in Alice, Texas. Honest construction news, project milestones, and community updates from Stadium Road.",
  },
};

export default function NewsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "News", href: "/news" }]} />
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Chapel Build News in Alice, Texas
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            Updates on the Stadium Road Chapel project as it happens. No
            fluff, just real progress.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-narrow">
          <div className="space-y-8">
            {NEWS_POSTS.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-limestone-200 shadow-sm"
              >
                <time
                  dateTime={post.date}
                  className="text-xs font-body text-oak-400 uppercase tracking-wider"
                >
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-oak mt-2 mb-3">
                  <Link
                    href={`/news/${post.slug}`}
                    className="hover:text-gold-600 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-oak-500 font-body leading-relaxed">
                  {post.summary}
                </p>
                <Link
                  href={`/news/${post.slug}`}
                  className="inline-flex items-center mt-4 text-gold-600 font-body font-semibold hover:text-gold-700 transition-colors text-sm group"
                >
                  Read more
                  <svg
                    className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
